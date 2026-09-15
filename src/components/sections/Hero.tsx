"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Download, ExternalLink, ChevronDown, Sparkles } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/AqsaY1234", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/aqsa-tabassum-/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:umaimaqsa@gmail.com", label: "Email" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16"
    >
      {/* Decorative ring */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-primary/5 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full border border-violet-500/5 pointer-events-none"
        aria-hidden="true"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-emerald-500/30 text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-emerald-400 font-medium text-xs tracking-wide">Also Available for remote opportunities</span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div variants={itemVariants}>
          <h1 className="font-display text-6xl md:text-7xl lg:text-8xl font-medium leading-none tracking-tight mb-4">
            Aqsa{" "}
            <span className="italic gradient-text">Tabassum</span>
          </h1>
        </motion.div>

        {/* Title */}
        <motion.div variants={itemVariants}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary/50" />
            <p className="font-mono text-sm md:text-base text-primary tracking-[0.15em] uppercase">
              Full Stack Developer
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary/50" />
          </div>
        </motion.div>

        {/* Bio */}
        <motion.p
          variants={itemVariants}
          className="text-muted-foreground text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-10"
        >
          I craft high-performance web applications with clean architecture and exceptional
          user experiences. Specializing in{" "}
          <span className="text-foreground font-medium">React</span>,{" "}
          <span className="text-foreground font-medium">Next.js</span>, and{" "}
          <span className="text-foreground font-medium">Node.js</span> — turning complex
          problems into elegant solutions.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-3 mb-12"
        >
          <motion.button
            onClick={scrollToProjects}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:shadow-[0_0_30px_hsl(195_100%_60%/0.4)] transition-all duration-300"
          >
            <ExternalLink className="w-4 h-4" />
            View Projects
          </motion.button>

          <motion.a
            href="/resume.pdf"
            download
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-border/80 text-foreground font-semibold text-sm hover:border-primary/40 hover:shadow-[0_0_20px_hsl(195_100%_60%/0.15)] transition-all duration-300"
          >
            <Download className="w-4 h-4" />
            Download Resume
          </motion.a>

          <motion.button
            onClick={scrollToContact}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl border border-violet-500/40 text-violet-300 font-semibold text-sm hover:bg-violet-500/10 hover:shadow-[0_0_20px_hsl(260_60%_65%/0.2)] transition-all duration-300"
          >
            <Sparkles className="w-4 h-4" />
            Contact Me
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div variants={itemVariants} className="flex items-center justify-center gap-3">
          {socialLinks.map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.1, y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="w-11 h-11 flex items-center justify-center rounded-xl glass border border-border/60 text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
            >
              <Icon className="w-4.5 h-4.5" />
            </motion.a>
          ))}
          <div className="h-6 w-px bg-border/60 mx-1" />
          {/* <span className="text-xs text-muted-foreground font-mono">@aqsatabassum</span> */}
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={itemVariants}
          className="mt-16 flex flex-wrap items-center justify-center gap-8 md:gap-16"
        >
          {[
            { value: "3+", label: "Years Experience" },
            { value: "4+", label: "Projects Built" },
            { value: "20+", label: "Tech Stack" },
            { value: "100%", label: "Remote Ready" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl gradient-text">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1 font-mono tracking-wide">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
        aria-label="Scroll down"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.button>
    </section>
  );
}
