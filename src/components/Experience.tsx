import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import { Briefcase, Award, ExternalLink, X, Eye, Clock, ArrowLeft, ArrowRight } from "lucide-react";
import { useExperiences } from "@/lib/api";
import { Experience as ExperienceType } from "@/lib/initialData";

const MAX_VISIBLE = 6;

const heading = {
    hidden: { opacity: 0, y: -30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const Experience = ({ showAll = false }: { showAll?: boolean }) => {
    const { data: experiences = [] } = useExperiences();
    const [previewCert, setPreviewCert] = useState<{ title: string; company: string; url: string } | null>(null);
    const visibleExperiences = showAll ? experiences : experiences.slice(0, MAX_VISIBLE);
    const hasMore = !showAll && experiences.length > MAX_VISIBLE;

    return (
        <section id="experience" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="container px-0 mx-auto">
                {showAll && (
                    <div className="max-w-6xl mx-auto mb-6">
                        <Link
                            to="/"
                            state={{ scrollTo: "experience" }}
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
                    className="text-4xl md:text-5xl font-bold mb-12 text-center"
                >
                    Internship <span className="text-gradient">Experience</span>
                </motion.h2>

                {/* Responsive Grid Layout (matches Projects & Certifications compact cards) */}
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {visibleExperiences.map((exp: ExperienceType, index: number) => (
                            <motion.div
                                key={exp.id}
                                initial={{ opacity: 0, y: 24 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.45, delay: index * 0.08 }}
                                className="h-full"
                            >
                                <div className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card/90 p-4 sm:p-5 text-left shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/70 hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)]">
                                    <div className="flex-1 flex flex-col">
                                        <div className="flex items-center justify-between gap-2 mb-3">
                                            <div className="p-2 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors shrink-0">
                                                {exp.type === "Internship"
                                                    ? <Briefcase className="w-4 h-4 text-primary" />
                                                    : <Award className="w-4 h-4 text-secondary" />}
                                            </div>
                                            <span className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold text-primary">
                                                <Clock className="w-2.5 h-2.5 shrink-0" />
                                                <span>{exp.period}</span>
                                            </span>
                                        </div>

                                        <h3 className="text-sm sm:text-base font-bold text-card-foreground mb-0.5 leading-snug break-words group-hover:text-primary transition-colors">
                                            {exp.title}
                                        </h3>
                                        <p className="text-xs text-secondary font-semibold mb-3 break-words">
                                            {exp.company_name}
                                        </p>

                                        <ul className="space-y-2 mb-4">
                                            {exp.description.map((item, i) => (
                                                <li key={i} className="text-xs text-muted-foreground flex items-start gap-1.5 leading-relaxed">
                                                    <span className="text-primary shrink-0 font-bold leading-relaxed">▸</span>
                                                    <span className="break-words">{item}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-auto border-t border-border/60 pt-2.5 flex min-h-[1.25rem] items-center justify-between gap-2">
                                        <span className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-2 py-0.5 text-[10px] font-medium text-secondary">
                                            {exp.type || "Experience"}
                                        </span>
                                        {exp.internship_url && (
                                            <button
                                                type="button"
                                                onClick={() => setPreviewCert({ title: exp.title, company: exp.company_name, url: exp.internship_url! })}
                                                className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                                            >
                                                <Eye className="w-3 h-3 shrink-0" />
                                                <span>Preview Certificate / Letter</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {hasMore && (
                        <div className="mt-8 text-center">
                            <Link
                                to="/experience/all"
                                className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-xs sm:text-sm font-semibold text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-md"
                            >
                                <span>See More</span>
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Interactive Certificate Preview Modal */}
            <AnimatePresence>
                {previewCert && (
                    <div
                        onClick={() => setPreviewCert(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm cursor-pointer"
                    >
                        <motion.div
                            onClick={(e) => e.stopPropagation()}
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-2xl bg-card border-2 border-border shadow-2xl rounded-2xl p-4 md:p-5 max-h-[82vh] flex flex-col justify-between cursor-default"
                        >
                            <div className="flex items-center justify-between pb-3 border-b border-border mb-3">
                                <div>
                                    <h3 className="text-lg font-bold text-foreground">{previewCert.title}</h3>
                                    <p className="text-xs text-muted-foreground font-medium">Organization: {previewCert.company}</p>
                                </div>
                                <button
                                    onClick={() => setPreviewCert(null)}
                                    className="p-1.5 rounded-full bg-muted/80 hover:bg-muted text-foreground transition-colors"
                                >
                                    <X className="w-4 h-4" />
                                </button>
                            </div>

                            {/* Document / Image / iframe Embed */}
                            <div className="flex-1 w-full min-h-[45vh] max-h-[52vh] rounded-xl overflow-hidden bg-slate-950/60 border border-border/80 flex items-center justify-center p-1.5 relative">
                                {/\.(jpg|jpeg|png|webp|gif|svg)($|\?)/i.test(previewCert.url) ? (
                                    <img
                                        src={previewCert.url}
                                        alt={previewCert.title}
                                        className="max-h-[50vh] w-auto max-w-full object-contain rounded-lg shadow-lg"
                                    />
                                ) : /\.pdf($|\?)/i.test(previewCert.url) ? (
                                    <iframe
                                        src={`${previewCert.url}#toolbar=0&navpanes=0&view=Fit`}
                                        className="w-full h-full min-h-[50vh] rounded-lg border-0"
                                        title={previewCert.title}
                                    />
                                ) : (
                                    <iframe
                                        src={previewCert.url}
                                        className="w-full h-full min-h-[50vh] rounded-lg border-0"
                                        title={previewCert.title}
                                    />
                                )}
                            </div>

                            {/* Modal Footer Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border mt-3">
                                <p className="text-[11px] text-muted-foreground">Click button to open original link in new tab.</p>
                                <a
                                    href={previewCert.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground font-semibold hover:bg-primary/90 shadow-md text-xs transition-all"
                                >
                                    <ExternalLink className="w-3.5 h-3.5" /> Open Verification Link
                                </a>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
};
