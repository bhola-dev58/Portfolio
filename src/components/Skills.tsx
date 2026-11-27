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

                {/* Compact 3x2 Grid Layout */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {visibleCategories.map((skillCat: SkillCategory) => (
                        <motion.div
                            key={skillCat.id || skillCat._id || skillCat.category}
                            variants={card}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.2 }}
                            className="h-full bg-card/90 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-border/80 hover:border-primary/70 shadow-sm hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)] cursor-default transition-all duration-300 flex flex-col items-center justify-center text-center"
                        >
                            <div className="w-full">
                                <h3 className="text-sm sm:text-base font-bold mb-3.5 text-primary flex items-center justify-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                                    {skillCat.category}
                                </h3>

                                <motion.div
                                    variants={stagger}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.1 }}
                                    className="flex flex-wrap justify-center gap-2"
                                >
                                    {(Array.isArray(skillCat.items) ? skillCat.items : []).map((skill: string, idx: number) => (
                                        <motion.div key={`${skillCat.id || skillCat._id || skillCat.category}-${skill}-${idx}`} variants={badge}>
                                            <Badge
                                                variant="secondary"
                                                className="rounded-full px-3 py-1 text-xs bg-secondary/10 text-card-foreground hover:bg-primary/15 hover:text-primary border border-secondary/30 hover:border-primary/50 transition-colors duration-200 cursor-default font-medium"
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

                {/* Full-Width Core CS Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.1 }}
                    className="max-w-6xl mx-auto mt-6"
                >
                    <div className="w-full rounded-2xl border border-border/80 bg-card/90 px-5 py-3.5 text-center shadow-sm backdrop-blur-md transition-all duration-300 hover:border-secondary/70 hover:shadow-[0_8px_30px_rgba(14,165,233,0.18)]">
                        <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground font-medium">
                            <span className="font-bold text-secondary mr-1.5">Core CS:</span>
                            Data Structures &amp; Algorithms · OOP · DBMS · Computer Networks · Multithreading
                        </p>
                    </div>
                </motion.div>

                {hasMore && (
                    <div className="max-w-6xl mx-auto mt-5 flex justify-end">
                        <Link
                            to="/skills/all"
                            className="group/link inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-muted-foreground transition-colors duration-200 hover:text-primary"
                        >
                            <span>See More</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5" />
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};
