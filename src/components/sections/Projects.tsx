"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Github, ExternalLink, Sparkles, ShoppingCart, Briefcase, LayoutDashboard } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "AI Resume Builder",
    tagline: "Land interviews with AI-crafted resumes",
    description:
      "A full-stack SaaS application where users input their work history and skills, and the platform uses OpenAI GPT-4 to generate tailored, ATS-friendly resumes. Users can choose from 10+ professional templates, preview in real-time, and export to PDF with one click. Built with Next.js App Router, server actions, and Stripe for premium plan payments.",
    icon: Sparkles,
    iconColor: "text-cyan-400",
    iconBg: "bg-cyan-400/10",
    gradient: "from-cyan-500/10 via-transparent to-transparent",
    border: "border-cyan-500/20",
    tags: ["Next.js 14", "OpenAI GPT-4", "TypeScript", "PostgreSQL", "Stripe", "Tailwind CSS"],
    features: [
      "AI-powered resume generation",
      "ATS score optimization",
      "PDF export with react-pdf",
      "10+ professional templates",
      "Stripe subscription billing",
      "User dashboard & history",
    ],
    github: "https://github.com/AqsaY1234/ai-resume-builder",
    demo: "https://ai-resume-builder-green-eight.vercel.app/",
    status: "Live",
    statusColor: "text-emerald-400 bg-emerald-400/10",
    year: "2024",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    tagline: "Full-featured store with real-time inventory",
    description:
      "A production-ready e-commerce web app with a customer-facing storefront and a full admin dashboard. Features include product catalog with categories & filters, cart management, secure Stripe checkout, order tracking, image uploads via Cloudinary, and an admin panel to manage products, orders, and customers. Auth handled with NextAuth.js.",
    icon: ShoppingCart,
    iconColor: "text-violet-400",
    iconBg: "bg-violet-400/10",
    gradient: "from-violet-500/10 via-transparent to-transparent",
    border: "border-violet-500/20",
    tags: ["Next.js 14", "Stripe", "Prisma ORM", "PostgreSQL", "NextAuth.js", "Cloudinary"],
    features: [
      "JWT authentication & sessions",
      "Stripe checkout & webhooks",
      "Admin dashboard (CRUD)",
      "Order tracking system",
      "Product search & filters",
      "Cloudinary image uploads",
    ],
    github: "https://github.com/AqsaY1234/ecommerce-platform",
    demo: "https://ecommerce-platform-sandy-one.vercel.app/",
    status: "Live",
    statusColor: "text-emerald-400 bg-emerald-400/10",
    year: "2024",
  },
  {
    id: 3,
    title: "Job Portal System",
    tagline: "Connecting talent with opportunity",
    description:
      "A dual-sided job marketplace built with the MERN stack. Employers can post jobs, manage applicants, and shortlist candidates. Job seekers can create profiles, upload resumes, apply to jobs, and track application status. Includes advanced search with location, salary range, and skill filters. JWT-based auth with role separation for employer and candidate.",
    icon: Briefcase,
    iconColor: "text-amber-400",
    iconBg: "bg-amber-400/10",
    gradient: "from-amber-500/10 via-transparent to-transparent",
    border: "border-amber-500/20",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Multer"],
    features: [
      "Role-based auth (employer/seeker)",
      "Advanced job search & filters",
      "Resume upload with Multer",
      "Application status tracking",
      "Employer applicant management",
      "Email notifications",
    ],
    github: "https://github.com/AqsaY1234/job-portal",
    demo: "https://job-portal-gamma-khaki.vercel.app/",
    status: "In Progress",
    statusColor: "text-amber-400 bg-amber-400/10",
    year: "2023",
  },
  {
    id: 4,
    title: "Task Management SaaS",
    tagline: "Team productivity, elevated",
    description:
      "A real-time collaborative project management tool inspired by Trello and Linear. Teams can create workspaces, organize tasks in kanban boards, assign members, set deadlines, and track progress via an analytics dashboard. Built with Next.js, Socket.io for real-time updates, Redis for caching, and role-based access control (Admin, Member, Viewer).",
    icon: LayoutDashboard,
    iconColor: "text-rose-400",
    iconBg: "bg-rose-400/10",
    gradient: "from-rose-500/10 via-transparent to-transparent",
    border: "border-rose-500/20",
    tags: ["Next.js 14", "Socket.io", "TypeScript", "Redis", "Prisma", "PostgreSQL"],
    features: [
      "Real-time kanban board",
      "Team workspaces & invite",
      "Analytics & progress charts",
      "Role-based access control",
      "Deadline & priority system",
      "Activity feed & notifications",
    ],
    github: "https://github.com/AqsaY1234/task-management-saas",
    demo: "https://task-management-mdgm.vercel.app/",
    status: "Live",
    statusColor: "text-emerald-400 bg-emerald-400/10",
    year: "2024",
  },
];

export function Projects() {
  return (
    <Section id="projects" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="03 — Projects"
          title="Featured Work"
          subtitle="4 production-grade projects showcasing full-stack skills — from AI integrations to real-time SaaS platforms."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className={`group glass rounded-2xl border ${project.border} bg-gradient-to-br ${project.gradient} overflow-hidden transition-all duration-300 hover:shadow-2xl cursor-default`}
            >
              {/* Card header */}
              <div className="p-6 pb-4">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-11 h-11 rounded-xl ${project.iconBg} flex items-center justify-center`}>
                      <project.icon className={`w-5 h-5 ${project.iconColor}`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg leading-tight">{project.title}</h3>
                      <p className="text-xs text-muted-foreground mt-0.5">{project.tagline}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-full ${project.statusColor}`}>
                      {project.status}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">{project.year}</span>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5">
                  {project.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-5">
                  {project.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                      <span className="text-xs text-muted-foreground">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tech-tag">{tag}</span>
                  ))}
                </div>
              </div>

              {/* Card footer */}
              <div className="px-6 pb-6 flex items-center gap-3">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-border/60 text-sm font-medium hover:border-primary/40 hover:text-primary transition-all duration-200"
                >
                  <Github className="w-3.5 h-3.5" />
                  Source Code
                </motion.a>
                <motion.a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary/10 border border-primary/30 text-primary text-sm font-medium hover:bg-primary/20 transition-all duration-200"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Live Demo
                </motion.a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View more CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="https://github.com/AqsaY1234"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors font-mono"
          >
            <Github className="w-4 h-4" />
            See all projects on GitHub →
          </a>
        </motion.div>
      </div>
    </Section>
  );
}
