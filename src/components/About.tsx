import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { GraduationCap, Mail, MapPin, Linkedin, Github } from "lucide-react";
import { useProfile, useEducation } from "@/lib/api";
import { Education } from "@/lib/initialData";

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const { data: profileData } = useProfile();
  const { data: education = [] } = useEducation();

  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    // Initial theme check for LeetCode card
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "catppuccin");

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          const isDark = document.documentElement.classList.contains("dark");
          setTheme(isDark ? "dark" : "catppuccin");
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="container px-0 mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center">
            About <span className="text-gradient">Me</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            <Card className="p-5 sm:p-6 bg-card/90 backdrop-blur-md border border-border/80 rounded-2xl shadow-sm hover:border-primary/70 hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)] transition-all duration-300">
              <h3 className="text-base sm:text-lg font-bold mb-2.5 text-primary">Career Objective</h3>
              <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground font-medium">
                Final-year Computer Science and Engineering student at <span className="text-card-foreground font-semibold">CMR Institute of Technology, Bengaluru</span>, with hands-on experience in full-stack development, backend engineering, Java and Generative AI. I build web applications, REST APIs, database-driven systems and AI-powered solutions using the <span className="text-card-foreground font-semibold">MERN stack, Java, Python, Docker and AWS</span>. Seeking SDE, Full-Stack and Backend Engineer roles in Bangalore &amp; Remote.
              </p>

              <div className="mt-5 pt-4 border-t border-border/60">
                <h3 className="text-sm font-bold mb-2.5 text-primary">LeetCode Activity</h3>
                <a
                  href="https://leetcode.com/u/bhola-dev58/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-xl border border-border/60"
                >
                  <img
                    src={`https://leetcard.jacoblin.cool/bhola-dev58?ext=heatmap&theme=${theme}&width=600`}
                    alt="LeetCode Stats"
                    className="w-full rounded-xl transition-transform duration-300 hover:scale-[1.01]"
                  />
                </a>
              </div>
            </Card>

            <Card className="p-5 sm:p-6 bg-card/90 backdrop-blur-md border border-border/80 rounded-2xl shadow-sm hover:border-secondary/70 hover:shadow-[0_8px_30px_rgba(14,165,233,0.18)] transition-all duration-300">
              <h3 className="text-base sm:text-lg font-bold mb-4 text-secondary">Education</h3>

              <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-3.5 top-3 bottom-3 w-0.5 bg-gradient-to-b from-secondary via-primary to-secondary/20" />

                <div className="space-y-5">
                  {education.map((edu: Education, index: number) => (
                    <div key={edu.id} className="relative pl-9">
                      <div className={`absolute left-2 top-1 w-3.5 h-3.5 rounded-full border-2 border-background shadow-sm z-10 ${index % 2 === 0 ? 'bg-primary' : 'bg-secondary'}`} />
                      <div className="space-y-0.5">
                        <div className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold mb-1 ${index % 2 === 0 ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                          {edu.period}
                        </div>
                        <h4 className="text-sm font-bold text-card-foreground flex items-center gap-1.5 leading-snug">
                          <GraduationCap className={`w-3.5 h-3.5 shrink-0 ${index % 2 === 0 ? 'text-primary' : 'text-secondary'}`} />
                          <span>{edu.institution}</span>
                        </h4>
                        <p className="text-xs leading-snug text-muted-foreground">{edu.degree}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="p-5 sm:p-6 bg-card/90 backdrop-blur-md border border-border/80 rounded-2xl shadow-sm hover:border-primary/70 hover:shadow-[0_8px_30px_rgba(249,115,22,0.18)] transition-all duration-300 md:col-span-2">
              <h3 className="text-base sm:text-lg font-bold mb-3 text-primary">Personal Details</h3>
              {profileData && (
                <div className="grid md:grid-cols-2 gap-4 sm:gap-6 text-muted-foreground text-xs sm:text-sm leading-snug break-words">
                  <div className="space-y-2.5">
                    <p className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <span><span className="font-semibold text-card-foreground">Location:</span> Bengaluru, Karnataka, India (Open to On-site / Remote)</span>
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-0.5">
                      <span className="font-semibold text-card-foreground">Contact:</span>
                      <a
                        href={`mailto:${profileData.email_personal || "bhola.dev58@gmail.com"}`}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 font-semibold text-xs transition-colors"
                      >
                        <Mail className="w-3 h-3" /> Email Me
                      </a>
                      <a
                        href={profileData.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-secondary/10 hover:bg-secondary/20 text-secondary border border-secondary/30 font-semibold text-xs transition-colors"
                      >
                        <Linkedin className="w-3 h-3" /> LinkedIn
                      </a>
                      <a
                        href={profileData.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-muted/70 hover:bg-muted text-foreground border border-border font-semibold text-xs transition-colors"
                      >
                        <Github className="w-3 h-3" /> GitHub
                      </a>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <p><span className="font-semibold text-card-foreground">Status:</span> {profileData.status_text || "Final-Year B.E. CSE, CMRIT Bengaluru"}</p>
                    <p><span className="font-semibold text-card-foreground">Availability:</span> {profileData.open_for || "Seeking SDE / Full-Stack & AI Developer roles in Bangalore & Remote"}</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
