"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Zap, Target, Globe, Coffee } from "lucide-react";

const highlights = [
  {
    icon: Zap,
    title: "Performance First",
    description: "I obsess over Core Web Vitals and build applications that load fast and feel snappy.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    icon: Target,
    title: "Problem Solver",
    description: "Complex challenges excite me. I break down difficult problems into clean, maintainable solutions.",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    icon: Globe,
    title: "Remote Native",
    description: "Experienced working across time zones with distributed teams. Clear async communication is my superpower.",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    icon: Coffee,
    title: "Continuous Learner",
    description: "The web evolves fast. I stay current with modern patterns, tools, and best practices daily.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
];

export function About() {
  return (
    <Section id="about" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="01 — About"
          title="Who I Am"
          subtitle="A passionate developer who loves building products that make a difference."
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            <p className="text-muted-foreground text-lg leading-relaxed">
              I&apos;m a <span className="text-foreground font-medium">Full Stack Developer</span> with
              3+ years of experience building scalable web applications from
              concept to deployment. My expertise spans the entire stack — from crafting pixel-perfect
              UIs with React and Next.js to engineering robust backends with Node.js and PostgreSQL.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              I thrive in collaborative environments and take pride in writing clean,
              well-documented code that teams love to work with. Whether it&apos;s a complex
              SaaS platform or a consumer-facing product, I bring the same level of care,
              attention to detail, and technical rigor to every project.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Currently looking for{" "}
              <span className="text-primary font-medium">remote opportunities</span> where
              I can contribute to meaningful products and continue growing as an engineer.
              I&apos;m particularly excited about startups and companies building tools that
              developers and businesses actually love using.
            </p>

            {/* Quick facts */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                { label: "Location", value: "Karachi (Remote)" },
                { label: "Timezone", value: "PKT / Flexible" },
                { label: "Languages", value: "English, Urdu" },
                { label: "Availability", value: "Immediate" },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl p-4">
                  <p className="text-xs text-muted-foreground font-mono uppercase tracking-wider mb-1">
                    {item.label}
                  </p>
                  <p className="text-sm font-medium">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Highlights grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -4 }}
                className="glass glass-hover rounded-2xl p-6 cursor-default"
              >
                <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center mb-4`}>
                  <item.icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <h3 className="font-semibold text-base mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
