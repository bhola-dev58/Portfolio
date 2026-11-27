import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail, Code2, MessageSquare, Award, FileText, Download, ExternalLink } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import profileImage from "@/assets/profile.png";
import resumePdf from "@/assets/resume/My_Resume.pdf";
import awsCertPdf from "@/assets/certificates/AWS Certified Developer - Associate Certification.pdf";

// Official Tech Brand SVG Logo Components
const JavaLogo = () => (
  <svg viewBox="0 0 100 100" className="w-6 h-6">
    {/* Red Steam Plumes */}
    <path fill="#E71B23" d="M51.5 5c-3 6.8-9 12.5-9 17.5 0 6.5 6.2 11.2 6.2 16.5 0 4.8-3.8 8.8-7.5 12.8 5.2-4.5 9-9.5 9-14.8 0-6.2-6.5-10.8-6.5-16.8 0-5.8 5.5-10.8 7.8-15.2z" />
    <path fill="#E71B23" d="M60.8 19.5c-3 4.2-6.8 8-6.8 11.8 0 4.8 4.2 8.2 4.2 12.2 0 3.2-2.5 6.2-5 9 3.5-3.2 6.2-6.8 6.2-10.5 0-4.5-4.5-7.8-4.5-12.2 0-4.2 3.8-7.5 5.9-10.3z" />
    {/* Blue Coffee Cup & Plate Layers */}
    <path fill="#5382A1" d="M30 42c12-3.8 32-3.8 44 0 6.8 2.2 4 5.2-2 6.5-13.8 2.8-31 2.8-43.5 0-4.8-1-5.5-4.5 1.5-6.5z" />
    <path fill="#3A5D7C" d="M37.5 51c8-2.2 21-2.2 29 0 4 1.2 2.2 3.2-1.5 4.2-9 2-20 2-28 0-3.5-1-4-3.2.5-4.2z" />
    <path fill="#5382A1" d="M39 58c7-1.8 18-1.8 25 0 3.5 1 1.8 2.5-1.2 3.2-7.8 1.8-17 1.8-23.8 0-3-1-3.2-2.5 0-3.2z" />
    <path fill="#3A5D7C" d="M24.5 66c17.5-4.8 46.5-4.8 63.8 0 7.8 2.2 3.5 5.5-4.8 7.2-20.2 4.2-47.5 4.2-66.2 0-7-1.5-6-5 7.2-7.2z" />
    {/* Red "Java" Typography */}
    <text x="50" y="94" textAnchor="middle" fill="#E71B23" fontSize="24" fontWeight="800" fontFamily="system-ui, -apple-system, sans-serif">Java</text>
  </svg>
);

const PythonLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path fill="#3776ab" d="M11.898 1.05c-5.26 0-4.935 2.28-4.935 2.28l.006 2.36h5.011v.708H4.992S1.7 6.035 1.7 11.314c0 5.28 2.88 5.1 2.88 5.1h1.722v-2.43s-.093-2.88 2.842-2.88h4.896s2.753.047 2.753-2.656V4.492s.434-3.442-4.895-3.442z" />
    <path fill="#ffe873" d="M12.102 22.95c5.26 0 4.935-2.28 4.935-2.28l-.006-2.36h-5.011v-.708h6.988s3.292.363 3.292-4.916c0-5.28-2.88-5.1-2.88-5.1h-1.722v2.43s.093 2.88-2.842 2.88h-4.896s-2.753-.047-2.753 2.656v3.957s-.434 3.442 4.895 3.442z" />
    <circle cx="8.6" cy="3.5" r=".8" fill="#fff" />
    <circle cx="15.4" cy="20.5" r=".8" fill="#fff" />
  </svg>
);

const ReactLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61dafb" strokeWidth="1.5" fill="none" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61dafb" strokeWidth="1.5" fill="none" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="10" ry="4.2" stroke="#61dafb" strokeWidth="1.5" fill="none" transform="rotate(120 12 12)" />
    <circle cx="12" cy="12" r="2" fill="#61dafb" />
  </svg>
);

const NodeLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path fill="#68a063" d="M12 2L2 7.8v11.4L12 25l10-5.8V7.8L12 2zm7.9 16.1l-7.9 4.6-7.9-4.6V8.9L12 4.3l7.9 4.6v9.2z" />
    <path fill="#417e38" d="M12 4.3v17.4l7.9-4.6V8.9L12 4.3z" />
  </svg>
);

const NextjsLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <circle cx="12" cy="12" r="10" fill="#000" stroke="#fff" strokeWidth="1.5" />
    <path stroke="#fff" strokeWidth="2" strokeLinecap="round" d="M9 8v8M15 8l-6 8M15 8v8" />
  </svg>
);

const AWSLogo = () => (
  <svg viewBox="0 0 64 48" className="w-7 h-7 text-slate-900 dark:text-white">
    <text
      x="32"
      y="23"
      textAnchor="middle"
      fontSize="18"
      fontWeight="900"
      fill="currentColor"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="-0.5"
    >
      aws
    </text>
    <path
      d="M12 31c12 8.5 28 8.5 40 0"
      stroke="#FF9900"
      strokeWidth="3.5"
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M47 28l6 2-2 6"
      stroke="#FF9900"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

const MongoDBLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path fill="#47A248" d="M12 2C11.6 4.3 9.4 8.7 9.4 12.3c0 3.8 2.2 6.5 2.6 7.7.1.3.3.3.4.1.7-1.4 2.2-4.1 2.2-7.8C14.6 8.7 12.4 4.3 12 2z" />
    <path fill="#499D4A" d="M11.9 22.8c-.1 0-.2-.1-.2-.2 0 0-.1-2.4-1.2-5-1.1-2.5-2.7-4.8-2.7-8.1 0-3.3 1.8-6.7 4.1-8.5.1-.1.2 0 .2.1 0 0 .1.1.1.2C10.1 3.5 8.6 6.6 8.6 9.5c0 3.1 1.5 5.2 2.5 7.6 1.1 2.5 1.1 4.7 1.1 4.7 0 .1-.1.2-.2.2z" />
    <path fill="#3F8E41" d="M12.1 22.8c-.1 0-.2-.1-.2-.2 0 0 0-2.2 1.1-4.7 1-2.4 2.5-4.5 2.5-7.6 0-2.9-1.5-6-3.6-8.2 0-.1 0-.2.1-.2s.2-.1.2 0c2.3 1.8 4.1 5.2 4.1 8.5 0 3.3-1.6 5.6-2.7 8.1-1.1 2.6-1.2 5-1.2 5 0 .1-.1.2-.3.2z" />
  </svg>
);

const DockerLogo = () => (
  <svg viewBox="0 0 24 24" className="w-6 h-6">
    <path fill="#2496ED" d="M13.98 11.08h1.86v1.74h-1.86zm-2.42 0h1.87v1.74h-1.87zm-2.43 0h1.87v1.74H9.13zm-2.43 0h1.87v1.74H6.7zm4.86-2.28h1.87v1.74h-1.87zm-2.43 0h1.87v1.74H9.13zm-2.43 0h1.87v1.74H6.7zm2.43-2.28h1.87v1.74H9.13zm12.35 6.78c-.46-.33-1.54-.44-2.38-.28-.27-.72-.73-1.34-1.31-1.78-.34-.26-.87-.45-1.34-.45h-.26c-.19-.48-.48-.92-.85-1.28l-.34.34c.29.3.52.66.67 1.05-.12.01-.25.03-.37.06-.9.2-1.63.78-2.02 1.6h-.37v-1.74h-1.87v1.74h-.54c-.26 0-.5.06-.72.18V6.5h1.87V4.76h-1.87V3h-1.86v1.76H9.13V3H7.26v1.76H5.4V6.5h1.86v4.54H4.5v1.74h1.76c-.03.22-.05.45-.05.68 0 3.37 2.74 6.1 6.1 6.1 3.23 0 5.89-2.5 6.08-5.7.53-.12 1.13-.08 1.63.15.5.24.89.65 1.1 1.16.08.19.26.31.46.31.05 0 .1 0 .15-.02.25-.09.38-.37.29-.62-.26-.74-.82-1.34-1.55-1.68z" />
  </svg>
);

export const Hero = () => {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Clear, recognizable icons positioned purely with Tailwind utility classes
  const innerOrbitSkills = [
    { name: "Java", icon: <JavaLogo />, pos: "top-[14.6%] right-[14.6%] translate-x-1/2 -translate-y-1/2", border: "border-amber-500/70" },
    { name: "Python", icon: <PythonLogo />, pos: "bottom-[14.6%] right-[14.6%] translate-x-1/2 translate-y-1/2", border: "border-sky-500/70" },
    { name: "React", icon: <ReactLogo />, pos: "bottom-[14.6%] left-[14.6%] -translate-x-1/2 translate-y-1/2", border: "border-cyan-400/70" },
    { name: "Node.js", icon: <NodeLogo />, pos: "top-[14.6%] left-[14.6%] -translate-x-1/2 -translate-y-1/2", border: "border-emerald-500/70" },
  ];

  const outerOrbitSkills = [
    { name: "Next.js", icon: <NextjsLogo />, pos: "top-0 left-1/2 -translate-x-1/2 -translate-y-1/2", border: "border-slate-400/70" },
    { name: "AWS", icon: <AWSLogo />, pos: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2", border: "border-amber-400/70" },
    { name: "MongoDB", icon: <MongoDBLogo />, pos: "bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2", border: "border-emerald-500/70" },
    { name: "Docker", icon: <DockerLogo />, pos: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2", border: "border-blue-400/70" },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 pt-[7rem] pb-24">
      <div className="container mx-auto z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          {/* Left Section - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-left lg:pr-6"
          >
            {/* Recruiter Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-400 text-xs sm:text-sm font-semibold mb-5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to SDE roles · Bengaluru
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-5"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-gradient">Bhola Yadav</span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl lg:text-3xl text-slate-800 dark:text-slate-100 mb-4 font-semibold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Full Stack & AI Software Engineer
            </motion.p>

            <motion.p
              className="text-base md:text-lg text-slate-600 dark:text-slate-300 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              I build full-stack web apps and real-time AI agents with <span className="text-foreground font-semibold">React, Node.js, Python, FastAPI, and AWS</span>.
            </motion.p>

            {/* Impact-Driven Stats Bar — Uniform Equal-Height Alignment */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.65 }}
              className="grid grid-cols-3 items-stretch gap-2 sm:gap-3 max-w-lg mx-auto lg:mx-0 mb-8 p-2.5 sm:p-3 rounded-2xl bg-background/40 dark:bg-slate-900/50 backdrop-blur-xl border border-border/60 dark:border-white/10 shadow-lg"
            >
              <div className="flex flex-col items-center justify-center text-center p-2 sm:p-2.5 rounded-xl hover:bg-primary/10 transition-colors h-full">
                <p className="text-xs sm:text-base md:text-lg font-bold text-primary leading-tight">6+ Production Apps</p>
                <p className="text-[10px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium leading-tight mt-1">Web & AI Systems</p>
              </div>
              <div className="border-x border-border/50 flex flex-col items-center justify-center text-center p-2 sm:p-2.5 rounded-xl hover:bg-secondary/10 transition-colors h-full">
                <p className="text-xs sm:text-base md:text-lg font-bold text-secondary leading-tight">180+</p>
                <p className="text-[10px] sm:text-xs text-slate-600 dark:text-slate-300 font-medium leading-tight mt-1">LeetCode Solved</p>
              </div>
              <div className="flex flex-col items-center justify-center text-center p-2 sm:p-2.5 rounded-xl hover:bg-amber-500/10 transition-colors h-full">
                <p className="text-xs sm:text-sm md:text-base font-bold text-amber-600 dark:text-amber-400 leading-tight">AWS Developer Associate</p>
                <p className="text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-300 font-medium leading-tight mt-1">Course Certified · Infosys Springboard</p>
              </div>
            </motion.div>

            {/* Clear Button Hierarchy: 1 Primary, 1 Secondary Outline, 1 Subtle Ghost */}
            <motion.div
              className="flex flex-wrap items-center gap-3 sm:gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                size="lg"
                className="rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base bg-primary hover:bg-primary/90 text-primary-foreground font-semibold shadow-lg shadow-orange-500/25 glow-effect cursor-pointer"
                onClick={() => handleScrollTo("projects")}
              >
                View Projects
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-6 sm:px-8 py-5 sm:py-6 text-sm sm:text-base border-2 border-primary/80 text-foreground hover:bg-primary/10 hover:text-primary font-semibold cursor-pointer gap-2"
                onClick={() => setIsResumeOpen(true)}
              >
                <FileText className="w-4 h-4" />
                My Resume
              </Button>
              <Button
                size="default"
                variant="ghost"
                className="rounded-full px-4 py-2.5 text-sm text-slate-600 dark:text-slate-300 hover:text-primary hover:bg-primary/10 font-medium gap-1.5"
                asChild
              >
                <a
                  href="https://wa.me/919198709984?text=Hi%20Bhola,%20I%20reviewed%20your%20portfolio%20bhola-yadav.vercel.app%20and%20would%20like%20to%20discuss%20a%20Developer%20opportunity!"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="w-4 h-4" /> Quick Chat
                </a>
              </Button>
            </motion.div>

            <motion.div
              className="flex gap-6 justify-center lg:justify-start mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <a
                href="https://github.com/bhola-dev58"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
                aria-label="GitHub Profile"
              >
                <Github className="w-7 h-7" />
              </a>
              <a
                href="https://linkedin.com/in/bhola-dev58"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-300 hover:text-secondary transition-colors"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-7 h-7" />
              </a>
              <a
                href="https://leetcode.com/u/bhola-dev58"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-600 dark:text-slate-300 hover:text-primary transition-colors"
                aria-label="LeetCode Profile"
              >
                <Code2 className="w-7 h-7" />
              </a>
              <a
                href="mailto:bhola.dev58@gmail.com"
                className="text-slate-600 dark:text-slate-300 hover:text-secondary transition-colors"
                aria-label="Email Direct"
              >
                <Mail className="w-7 h-7" />
              </a>
            </motion.div>
          </motion.div>

          {/* Right Section - Solar System Orbiting Tech Stack Around Profile Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex justify-center items-center relative my-6 lg:my-0 py-4 min-h-[340px] md:min-h-[500px]"
          >
            {/* Outer Solar Orbit Ring */}
            <motion.div
              className="absolute w-[310px] h-[310px] md:w-[460px] md:h-[460px] rounded-full border-2 border-primary/40 border-dashed pointer-events-none shadow-[0_0_15px_rgba(249,115,22,0.15)]"
              animate={{ rotate: -360 }}
              transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
            >
              {outerOrbitSkills.map((skill, index) => (
                <div
                  key={index}
                  className={`absolute ${skill.pos} pointer-events-auto`}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
                    className={`w-11 h-11 md:w-13 md:h-13 rounded-full bg-background/90 dark:bg-slate-900/90 backdrop-blur-md border-2 ${skill.border} shadow-xl flex items-center justify-center hover:scale-125 transition-all group relative cursor-pointer`}
                  >
                    <span className="w-6 h-6 md:w-7 md:h-7 flex items-center justify-center">{skill.icon}</span>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-white border border-border shadow-md whitespace-nowrap pointer-events-none z-30">
                      {skill.name}
                    </span>
                  </motion.div>
                </div>
              ))}
            </motion.div>

            {/* Inner Solar Orbit Ring */}
            <motion.div
              className="absolute w-[210px] h-[210px] md:w-[320px] md:h-[320px] rounded-full border-2 border-secondary/50 border-dashed pointer-events-none shadow-[0_0_15px_rgba(14,165,233,0.15)]"
              animate={{ rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
            >
              {innerOrbitSkills.map((skill, index) => (
                <div
                  key={index}
                  className={`absolute ${skill.pos} pointer-events-auto`}
                >
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                    className={`w-11 h-11 md:w-12 md:h-12 rounded-full bg-background/90 dark:bg-slate-900/90 backdrop-blur-md border-2 ${skill.border} shadow-lg flex items-center justify-center hover:scale-125 transition-all group relative cursor-pointer`}
                  >
                    <span className="w-6 h-6 md:w-7 md:h-7 flex items-center justify-center">{skill.icon}</span>
                    <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-bold px-2 py-0.5 rounded bg-slate-900 text-white border border-border shadow-md whitespace-nowrap pointer-events-none z-30">
                      {skill.name}
                    </span>
                  </motion.div>
                </div>
              ))}
            </motion.div>

            {/* Center Profile Photo Frame (The Core / Sun) */}
            <div className="relative z-20 flex flex-col items-center">
              <motion.div
                className="relative w-36 h-36 md:w-52 md:h-52"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                {/* Photo Circle */}
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-primary/40 shadow-2xl glow-effect bg-white">
                  <img
                    src={profileImage}
                    alt="Bhola Yadav - Full-Stack Developer"
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Accurate Course Certificate Badge */}
                <a
                  href={awsCertPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-1 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/95 dark:bg-slate-950/95 border-2 border-amber-500/80 shadow-xl text-[10px] md:text-[11px] font-extrabold text-amber-400 hover:text-amber-300 backdrop-blur-md transition-all cursor-pointer z-30 whitespace-nowrap hover:scale-105"
                >
                  <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" /> AWS Developer Course
                </a>
              </motion.div>
            </div>

            {/* Ambient Background Glow */}
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl -z-10 rounded-full" />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="hidden md:block absolute bottom-4 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-primary/70 rounded-full flex justify-center">
          <motion.div
            className="w-1.5 h-3 bg-primary rounded-full mt-2"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>

      {/* Resume In-Page Browser PDF Viewer Modal */}
      <Dialog open={isResumeOpen} onOpenChange={setIsResumeOpen}>
        <DialogContent className="max-w-5xl w-[95vw] h-[88vh] flex flex-col p-4 sm:p-6 bg-card border border-border shadow-2xl rounded-2xl z-50">
          <DialogHeader className="flex flex-row items-center justify-between pr-8 pb-3 border-b border-border/60">
            <DialogTitle className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
              <FileText className="w-5 h-5 text-primary" />
              Bhola Yadav — Resume
            </DialogTitle>
            <div className="flex items-center gap-2 mr-2">
              <a
                href={resumePdf}
                download="Bhola_Yadav_Resume.pdf"
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 flex items-center gap-1.5 transition-colors"
                title="Download PDF"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </a>
              <a
                href={resumePdf}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold px-3 py-1.5 rounded-full bg-secondary/15 hover:bg-secondary/25 text-foreground border border-border flex items-center gap-1.5 transition-colors"
                title="Open in new tab"
              >
                <ExternalLink className="w-3.5 h-3.5" /> Open Tab
              </a>
            </div>
          </DialogHeader>

          <div className="flex-1 w-full h-full min-h-0 rounded-xl overflow-hidden border border-border/60 bg-muted/20">
            <iframe
              src={`${resumePdf}#toolbar=1`}
              title="Bhola Yadav Resume"
              className="w-full h-full border-0 rounded-xl"
            />
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};
