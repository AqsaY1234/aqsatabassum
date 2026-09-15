"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Web Developer",
    company: "Cubix Tech",
    location: "Karachi, PK",
    period: "2023 — 2026",
    type: "Full-time",
    description:
      "Building modern, scalable, and responsive web applications using React, Next.js, Node.js, and PostgreSQL. Skilled in developing REST APIs, authentication systems, and database-driven applications with a strong focus on performance and user experience.",
    highlights: [
      "Developed and maintained scalable full-stack web applications using React.js, Next.js, Node.js, and PostgreSQL",
      "Implemented secure authentication, authorization, and database management solutions",
      "Successfully delivered multiple projects from development to deployment",
      "Followed best coding practices while collaborating with cross-functional teams",
    ],
    tags: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs"],
    current: true,
  },
  {
    role: "Lecturer",
    company: "Aptech Learning Centre",
    location: "Karachi, PK",
    period: "",
    type: "Teaching",
    description:
      "Taught web development concepts and guided students through building full-stack applications, covering core programming, database management, and modern JavaScript frameworks.",
    highlights: [
      "Developed and maintained scalable full-stack web applications using React.js, Next.js, Node.js, and PostgreSQL",
      "Implemented secure authentication, authorization, and database management solutions for web applications",
      "Successfully delivered multiple projects from development to deployment while following best coding practices and collaborating with cross-functional teams",
    ],
    tags: ["React.js", "Next.js", "Node.js", "PostgreSQL"],
    current: false,
  },
];

export function Experience() {
  return (
    <Section id="experience" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          eyebrow="04 — Experience"
          title="Work History"
          subtitle="My professional journey building real-world products and growing as an engineer."
        />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary/50 via-violet-500/30 to-transparent" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative pl-16 md:pl-20"
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-6 top-6 -translate-x-1/2">
                  {exp.current ? (
                    <span className="relative flex h-4 w-4">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-40" />
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-primary" />
                    </span>
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-border bg-background" />
                  )}
                </div>

                {/* Card */}
                <div className={`glass rounded-2xl p-6 transition-all duration-300 hover:border-primary/30 ${exp.current ? "border-primary/20 glow-cyan" : ""}`}>
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">{exp.role}</h3>
                      <p className="text-primary font-medium text-sm">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-start sm:items-end gap-1">
                      <span className={`text-xs font-mono px-2 py-1 rounded-full ${exp.current ? "text-emerald-400 bg-emerald-400/10" : "text-muted-foreground bg-muted"}`}>
                        {exp.type}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        {exp.period && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {exp.period}
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {exp.description}
                  </p>

                  <ul className="space-y-2 mb-4">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1.5 text-xs">◆</span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.tags.map((tag) => (
                      <span key={tag} className="tech-tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
