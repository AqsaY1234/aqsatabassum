"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";

const skillCategories = [
  {
    category: "Frontend",
    color: "cyan",
    gradient: "from-cyan-500/20 to-cyan-500/5",
    border: "border-cyan-500/20",
    dot: "bg-cyan-400",
    skills: [
      { name: "React.js", level: 90 },
      { name: "HTML5 / CSS3", level: 95 },
      { name: "JavaScript", level: 92 },
      { name: "Tailwind CSS", level: 90 },
    ],
  },
  {
    category: "Backend",
    color: "violet",
    gradient: "from-violet-500/20 to-violet-500/5",
    border: "border-violet-500/20",
    dot: "bg-violet-400",
    skills: [
      { name: "Node.js", level: 88 },
      { name: "PHP / Core PHP", level: 85 },
      { name: "Laravel", level: 80 },
      { name: "REST APIs", level: 90 },
    ],
  },
  {
    category: "Database",
    color: "emerald",
    gradient: "from-emerald-500/20 to-emerald-500/5",
    border: "border-emerald-500/20",
    dot: "bg-emerald-400",
    skills: [
      { name: "MySQL / SQL", level: 90 },
      { name: "PostgreSQL", level: 85 },
      { name: "MongoDB", level: 80 },
    ],
  },
  {
    category: "Tools & Auth",
    color: "amber",
    gradient: "from-amber-500/20 to-amber-500/5",
    border: "border-amber-500/20",
    dot: "bg-amber-400",
    skills: [
      { name: "Git & GitHub", level: 92 },
      { name: "JWT Authentication", level: 88 },
      { name: "Role-Based Access Control", level: 85 },
      { name: "Vercel", level: 90 },
    ],
  },
];

const colorMap: Record<string, { bar: string; text: string }> = {
  cyan: { bar: "bg-cyan-400", text: "text-cyan-400" },
  violet: { bar: "bg-violet-400", text: "text-violet-400" },
  emerald: { bar: "bg-emerald-400", text: "text-emerald-400" },
  amber: { bar: "bg-amber-400", text: "text-amber-400" },
};

export function Skills() {
  return (
    <Section id="skills" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="02 — Skills"
          title="Technical Expertise"
          subtitle="A curated set of technologies I use to build production-grade applications."
        />

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
          {skillCategories.map((cat, catIndex) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              whileHover={{ y: -6 }}
              className={`glass rounded-2xl p-6 border ${cat.border} bg-gradient-to-b ${cat.gradient} cursor-default transition-all duration-300 hover:shadow-lg`}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <div className={`w-2.5 h-2.5 rounded-full ${cat.dot}`} />
                <h3 className="font-semibold text-base">{cat.category}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {cat.skills.map((skill, i) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: catIndex * 0.1 + i * 0.07 + 0.2 }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <span className={`text-xs font-mono ${colorMap[cat.color].text}`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${colorMap[cat.color].bar}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1,
                          delay: catIndex * 0.1 + i * 0.1 + 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional tech pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {[
            "jQuery", "AJAX", "MVC", "OOP Concepts", "WordPress", "Postman",
            "Bootstrap", "XML", "SEO", "Internet Security", "APIs",
          ].map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
