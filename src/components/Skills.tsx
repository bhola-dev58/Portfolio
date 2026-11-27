import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSkills } from "@/lib/api";
import { SkillCategory } from "@/lib/initialData";

const MAX_VISIBLE = 6;

const badge = {
    hidden: { opacity: 0, scale: 0.7 },
    visible: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 280, damping: 18 } },
};

const card = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
};

export const Skills = ({ showAll = false }: { showAll?: boolean }) => {
    const { data: skillCategories = [] } = useSkills();
    const visibleCategories = showAll ? skillCategories : skillCategories.slice(0, MAX_VISIBLE);
    const hasMore = !showAll && skillCategories.length > MAX_VISIBLE;

    return (
        <section id="skills" className="py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="container px-0 mx-auto">
                {showAll && (
                    <div className="max-w-6xl mx-auto mb-6">
                        <Link
                            to="/"
                            state={{ scrollTo: "skills" }}
                            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-primary transition-colors"
                        >
                            <ArrowLeft className="w-3.5 h-3.5" />
                            <span>Back to Home</span>
                        </Link>
                    </div>
                )}

                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: -30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="text-4xl md:text-5xl font-bold mb-12 text-center"
                >
                    Technical <span className="text-gradient">Skills</span>
                </motion.h2>

                {/* Compact 3-Column Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {visibleCategories.map((skillCat: SkillCategory) => (
                        <motion.div
                            key={skillCat.id || skillCat._id || skillCat.category}
                            variants={card}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="bg-card/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-border/80 hover:border-primary/70 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)] cursor-default transition-all duration-300 flex flex-col items-center text-center"
                        >
                            <div className="w-full">
                                <h3 className="text-sm sm:text-base font-bold mb-3 text-primary flex items-center justify-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    {skillCat.category}
                                </h3>

                                <motion.div
                                    variants={stagger}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.1 }}
                                    className="flex flex-wrap justify-center gap-1.5"
                                >
                                    {(Array.isArray(skillCat.items) ? skillCat.items : []).map((skill: string, idx: number) => (
                                        <motion.div key={`${skillCat.id || skillCat._id || skillCat.category}-${skill}-${idx}`} variants={badge}>
                                            <Badge
                                                variant="secondary"
                                                className="rounded-full px-2.5 py-0.5 text-[11px] bg-secondary/10 text-card-foreground hover:bg-primary/15 hover:text-primary border border-secondary/30 hover:border-primary/50 transition-colors duration-200 cursor-default font-medium"
                                            >
                                                {skill}
                                            </Badge>
                                        </motion.div>
                                    ))}
                                </motion.div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {hasMore && (
                    <div className="mt-8 text-center">
                        <Link
                            to="/skills/all"
                            className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-5 py-2 text-xs sm:text-sm font-semibold text-primary shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground hover:shadow-md"
                        >
                            <span>See More</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                    </div>
                )}

                {/* LeetCode Profile Card */}
                {!showAll && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45, delay: 0.2 }}
                        className="mt-10 text-center"
                    >
                        <div className="inline-block bg-card/90 backdrop-blur-md px-5 py-3.5 sm:px-6 sm:py-4 rounded-2xl border border-border/80 hover:border-secondary/70 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(14,165,233,0.18)] transition-all duration-300">
                            <h3 className="text-sm font-bold mb-1 text-secondary">Coding Platform</h3>
                            <a
                                href="https://leetcode.com/u/bhola-dev58"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-muted-foreground hover:text-primary transition-colors font-medium text-xs leading-snug inline-flex items-center gap-1.5"
                            >
                                LeetCode Profile: <span className="font-bold text-card-foreground hover:underline">bhola-dev58</span>
                            </a>
                        </div>
                    </motion.div>
                )}
            </div>
        </section>
    );
};
