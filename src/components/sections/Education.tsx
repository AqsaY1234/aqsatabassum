"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { GraduationCap, Award } from "lucide-react";

const education = [
  {
    degree: "Masters in Computer Science",
    institution: "Virtual University of Pakistan",
    location: "Pakistan",
    period: "",
    grade: "",
    description: "",
  },
  {
    degree: "Bachelor of Science in Computer Science",
    institution: "University of Karachi",
    location: "Karachi, Pakistan",
    period: "",
    grade: "",
    description: "",
  },
  {
    degree: "Intermediate in Pre-Engineering",
    institution: "Sir Syed Government Girls College",
    location: "Karachi, Pakistan",
    period: "",
    grade: "",
    description: "",
  },
  {
    degree: "Matriculation",
    institution: "Darakhshan Grammar School",
    location: "Karachi, Pakistan",
    period: "",
    grade: "",
    description: "",
  },
];

const certifications = [
  {
    title: "MySQL",
    issuer: "",
    date: "",
    color: "text-amber-400",
    bg: "bg-amber-400/10",
    border: "border-amber-400/20",
    credentialUrl: "#",
  },
  {
    title: "Google Search Engine Optimization (SEO)",
    issuer: "",
    date: "",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
    border: "border-blue-400/20",
    credentialUrl: "#",
  },
  {
    title: "Client-Side Scripting with JavaScript",
    issuer: "",
    date: "",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
    border: "border-emerald-400/20",
    credentialUrl: "#",
  },
  {
    title: "Microsoft CPIS Course Program",
    issuer: "",
    date: "",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
    border: "border-cyan-400/20",
    credentialUrl: "#",
  },
  {
    title: "HTML5",
    issuer: "",
    date: "",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
    border: "border-violet-400/20",
    credentialUrl: "#",
  },
  {
    title: "XML",
    issuer: "",
    date: "",
    color: "text-rose-400",
    bg: "bg-rose-400/10",
    border: "border-rose-400/20",
    credentialUrl: "#",
  },
  {
    title: "Internet Security",
    issuer: "",
    date: "",
    color: "text-pink-400",
    bg: "bg-pink-400/10",
    border: "border-pink-400/20",
    credentialUrl: "#",
  },
];

export function Education() {
  return (
    <Section id="education" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="05 — Education"
          title="Credentials"
          subtitle="Academic foundation and professional certifications that back my skills."
        />

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                <GraduationCap className="w-4.5 h-4.5 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Education</h3>
            </div>

            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="glass rounded-2xl p-5 border-gradient mb-4 last:mb-0"
              >
                <h4 className="font-semibold text-base leading-tight">{edu.degree}</h4>
                <p className="text-primary text-sm font-medium mt-1">{edu.institution}</p>
                <p className="text-muted-foreground text-xs mt-0.5">{edu.location}</p>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 rounded-xl bg-violet-500/10 flex items-center justify-center">
                <Award className="w-4.5 h-4.5 text-violet-400" />
              </div>
              <h3 className="font-semibold text-lg">Certifications</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {certifications.map((cert, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className={`glass rounded-xl p-4 border ${cert.border} ${cert.bg} transition-all duration-200`}
                >
                  <h4 className="text-sm font-medium leading-tight">{cert.title}</h4>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
