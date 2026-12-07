"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FileText } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";
import Link from "next/link";
import BentoCard from "@/components/ui/BentoCard";
import ProjectCaseStudyModal, {
  type CaseStudyProject,
} from "@/components/ui/ProjectCaseStudyModal";

interface ProjectItem extends CaseStudyProject {
  desc: string;
}

const projects: ProjectItem[] = [
  {
    title: "School Management & Operations ERP",
    badge: "Production • Live in 2 Schools",
    desc: "An all-in-one school ERP running daily across 2 schools for 500+ students — covering student records, class & transport attendance, fee billing, staff & expenses, an Expo teacher mobile app, an admin AI assistant, and automated WhatsApp & call reminders.",
    tags: [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Expo / React Native",
      "LLM Assistant",
      "Razorpay",
      "WhatsApp Bot",
    ],
    link: "https://school-fee-app.vercel.app",
    github: "https://github.com/ayushv9098/school-fee-app",
    caseStudy: {
      summary:
        "End-to-end school management ecosystem replacing manual registers across every department — admissions/records, attendance, transport, staff, accounting, parent messaging, and mobile teacher ops.",
      highlights: [
        "Unified Next.js + Supabase PostgreSQL ERP managing students, classes, staff, expenses, and records with Row-Level Security (RLS).",
        "Expo / React Native Teacher Mobile App with camera selfie & GPS attendance, plus class and bus/transport attendance tracking.",
        "Authenticated Admin AI assistant querying live Supabase student and attendance data for instant operational insights.",
        "Automated WhatsApp bot (@whiskeysockets/baileys), scheduled call/payment reminders, Razorpay checkout, PDF receipts, and Playwright E2E tests.",
      ],
    },
  },
  {
    title: "Pobble POS",
    badge: "POS Platform • Web & Android",
    desc: "A fast, reliable point-of-sale and billing system engineered for retail shops, cafés, and restaurants — featuring offline-first order billing, Supabase cloud synchronization, thermal receipt printing, and a Flutter Android companion app.",
    tags: [
      "React",
      "Vite",
      "Supabase",
      "Offline POS",
      "Thermal Receipt",
      "Flutter / Android",
    ],
    link: "https://pobblepos.in/",
    caseStudy: {
      summary:
        "Multi-surface billing and counter POS platform built to keep shops, cafés, and restaurants running smoothly even during unreliable internet connectivity.",
      highlights: [
        "Offline-first POS architecture allowing uninterrupted counter billing with local persistence and Supabase sync.",
        "Thermal receipt formatting and rapid checkout workflow optimized for high-volume retail and café counters.",
        "Cross-platform Flutter/Android companion support paired with the fast React + Vite web POS deployed on Netlify.",
        "Catalog, tax, discount validation, and store session controls tailored for daily merchant operations.",
      ],
      statusNote: "Private repository",
    },
  },
  {
    title: "Dearly — Surprise & Keepsake Builder",
    badge: "Interactive Builder • Express API",
    desc: "A private, ad-free interactive web platform to craft personalized keepsake websites, anniversary letters, and memory scrapbooks in seconds — backed by an Express.js REST API, QR sharing, Lottie micro-interactions, and Remotion previews.",
    tags: [
      "React",
      "Vite",
      "Express.js",
      "REST APIs",
      "Lottie",
      "Tailwind CSS",
    ],
    link: "https://dearlys.vercel.app/",
    github: "https://github.com/ayushv9098/surprise",
  },
  {
    title: "Student Document Cloud",
    badge: "Academic Archive • Cloud Storage",
    desc: "A digital academic archive tailored for institutes to organize session-wise student profiles, verify credentials, and manage institutional records with Supabase & Firebase storage and role-based access controls.",
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "Firebase",
      "Tailwind CSS",
    ],
    link: "https://student-duc.vercel.app",
    github: "https://github.com/ayushv9098/student-doc-management",
  },
  {
    title: "Quick Greets",
    badge: "Consumer Web App • PWA",
    desc: "A fast, zero-login consumer web platform offering curated, ready-to-share wishes and greeting collections for festivals, birthdays, and occasions with instant 1-tap copy and mobile PWA installability.",
    tags: ["Next.js", "TypeScript", "PWA", "SEO Engine", "Instant Copy"],
    caseStudy: {
      summary:
        "Lightweight, mobile-first greeting discovery platform designed for instant 1-tap message copying and sharing on WhatsApp and social media without account friction.",
      highlights: [
        "Zero-login architecture with instant clipboard copy and direct WhatsApp/social sharing flows.",
        "Multi-occasion & multi-tone categorization (festivals, birthdays, anniversaries, formal & heartfelt).",
        "SEO-first Next.js routing and Progressive Web App (PWA) support for fast mobile repeat usage.",
      ],
      statusNote: "Private repository • quickgreets.in hosting pending renewal",
    },
  },
];

export default function Projects() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="pt-16 sm:pt-24 pb-8 sm:pb-12 relative border-t border-white/[0.06]"
    >
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] max-w-full h-[350px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.03),transparent)] pointer-events-none -z-10" />

      <div className="section-container relative z-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-neutral-400 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
            <span>Selected Works</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
            Featured <span className="silver-gradient">Projects</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 leading-relaxed font-light">
            Real products and mission-critical applications I have architected,
            deployed, and actively maintain.
          </p>
        </div>

        {/* Sticky Stacking List */}
        <div className="w-full flex flex-col relative mt-8 sm:mt-12 pb-16 max-w-4xl mx-auto gap-8 sm:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="sticky w-full"
              style={{ top: `calc(7rem + ${index * 1.25}rem)` }}
            >
              <BentoCard className="p-6 sm:p-8 !bg-[#060608] hover:!bg-[#0a0a0c] border border-white/10 shadow-[0_-12px_40px_rgba(0,0,0,0.8)] group hover:border-white/20 transition-all duration-300 rounded-3xl !transform-none">
                <div className="flex flex-col md:flex-row gap-6 md:gap-10 justify-between items-start md:items-center w-full">
                  {/* Info Container */}
                  <div className="flex-1 min-w-0 w-full">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white/50" />
                    <span>{project.badge}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-neutral-200 transition-colors">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-neutral-400 leading-relaxed mb-6 font-light max-w-2xl">
                    {project.desc}
                  </p>

                  {/* Technology Pills */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                  {/* Actions */}
                  <div className="flex flex-row flex-wrap md:flex-col items-center md:items-stretch gap-2.5 sm:gap-3 w-full md:w-44 mt-1 md:mt-0 pt-4 md:pt-0 border-t border-white/10 md:border-t-0 shrink-0">
                    {project.link && (
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 md:flex-none md:w-full inline-flex justify-center items-center gap-2 bg-white hover:bg-neutral-100 text-neutral-950 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 shadow-[0_2px_12px_rgba(255,255,255,0.2)] whitespace-nowrap"
                      >
                        <span>Live Demo</span>
                        <ExternalLink size={14} className="stroke-[2.5]" />
                      </Link>
                    )}

                    {project.github && (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 md:flex-none md:w-full inline-flex justify-center items-center gap-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200 whitespace-nowrap"
                      >
                        <GithubIcon size={14} />
                        <span>Source Code</span>
                      </Link>
                    )}

                    {project.caseStudy && (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="flex-1 md:flex-none md:w-full inline-flex justify-center items-center gap-2 bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-neutral-300 hover:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors duration-200 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        <FileText size={14} />
                        <span>Case Study</span>
                      </button>
                    )}
                  </div>
                </div>
              </BentoCard>
            </motion.div>
          ))}
        </div>
      </div>

      <ProjectCaseStudyModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
