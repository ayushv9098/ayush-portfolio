"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  AudioWaveform,
  Braces,
  Cpu,
  Database,
  GitBranch,
  Monitor,
  MousePointerClick,
  Network,
  Orbit,
  ScanEye,
  Search,
  ShieldCheck,
  Smartphone,
  Terminal,
  Webhook,
  Workflow,
  Wrench,
} from "lucide-react";
import {
  Android,
  AWS,
  CursorLight,
  Docker,
  ExpressJsLight,
  Figma,
  Firebase,
  Flutter,
  FramerLight,
  GitHubLight,
  HTML5,
  JavaScript,
  Kotlin,
  Linux,
  MongoDB,
  Netlify,
  NodeJs,
  OpenAI,
  PostgreSQL,
  Postman,
  Python,
  React as ReactLogo,
  ShadcnUI,
  Supabase,
  TailwindCSS,
  TypeScript,
  VercelLight,
} from "developer-icons";
import {
  siAisdk,
  siClaudecode,
  siExpo,
  siGsap,
  siJetpackcompose,
  siLangchain,
  siModelcontextprotocol,
  siNextdotjs,
  siPrisma,
  type SimpleIcon,
} from "simple-icons";

function SimpleBrandIcon({
  icon,
  color,
}: {
  icon: SimpleIcon;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-full h-full shrink-0"
      fill={color ?? `#${icon.hex}`}
      aria-hidden="true"
    >
      <path d={icon.path} />
    </svg>
  );
}

const SkillLogos: Record<string, ReactNode> = {
  // Frontend
  "Next.js": <SimpleBrandIcon icon={siNextdotjs} color="#FFFFFF" />,
  "React": <ReactLogo size={16} className="w-full h-full" />,
  "TypeScript": <TypeScript size={16} className="w-full h-full" />,
  "JavaScript": <JavaScript size={16} className="w-full h-full" />,
  "Tailwind CSS": <TailwindCSS size={16} className="w-full h-full" />,
  "shadcn/ui": <ShadcnUI size={16} className="w-full h-full [&>g]:stroke-white" />,
  "Framer Motion": <FramerLight size={16} className="w-full h-full" />,
  "GSAP": <SimpleBrandIcon icon={siGsap} />,
  "HTML/CSS": <HTML5 size={16} className="w-full h-full" />,

  // Mobile
  "Kotlin": <Kotlin size={16} className="w-full h-full" />,
  "Jetpack Compose": <SimpleBrandIcon icon={siJetpackcompose} />,
  "Flutter": <Flutter size={16} className="w-full h-full" />,
  "Expo": <SimpleBrandIcon icon={siExpo} color="#FFFFFF" />,
  "Android SDK": <Android size={16} className="w-full h-full" />,

  // Backend & Cloud
  "Node.js": <NodeJs size={16} className="w-full h-full" />,
  "Express.js": <ExpressJsLight size={16} className="w-full h-full" />,
  "Python": <Python size={16} className="w-full h-full" />,
  "REST APIs": <Webhook size={16} className="w-full h-full text-sky-400" />,
  "PostgreSQL": <PostgreSQL size={16} className="w-full h-full" />,
  "SQL": <Database size={16} className="w-full h-full text-sky-400" />,
  "MongoDB": <MongoDB size={16} className="w-full h-full" />,
  "Prisma": <SimpleBrandIcon icon={siPrisma} color="#FFFFFF" />,
  "AWS": <AWS size={16} className="w-full h-full [&>path:first-child]:fill-white" />,
  "Firebase": <Firebase size={16} className="w-full h-full" />,
  "Supabase": <Supabase size={16} className="w-full h-full" />,

  // Tools & Deployment
  "Docker": <Docker size={16} className="w-full h-full" />,
  "Vercel": <VercelLight size={16} className="w-full h-full" />,
  "Netlify": <Netlify size={16} className="w-full h-full" />,
  "Git & GitHub": <GitHubLight size={16} className="w-full h-full" />,
  "Postman": <Postman size={16} className="w-full h-full" />,
  "Linux": <Linux size={16} className="w-full h-full" />,
  "Figma": <Figma size={16} className="w-full h-full" />,

  // AI & ML
  "Claude Code": <SimpleBrandIcon icon={siClaudecode} />,
  "OpenAI Codex": <OpenAI size={16} className="w-full h-full [&>path]:fill-white" />,
  "Antigravity": <Terminal size={16} className="w-full h-full text-sky-400" />,
  "Cursor": <CursorLight size={16} className="w-full h-full" />,
  "MCP": <SimpleBrandIcon icon={siModelcontextprotocol} color="#FFFFFF" />,
  "LangChain": <SimpleBrandIcon icon={siLangchain} />,
  "AI SDK": <SimpleBrandIcon icon={siAisdk} color="#FFFFFF" />,
  "RAG": <Search size={16} className="w-full h-full text-emerald-400" />,
  "AI Agents": <Workflow size={16} className="w-full h-full text-sky-400" />,
  "Autonomous AI": <Orbit size={16} className="w-full h-full text-sky-400" />,
  "Multi-Agent": <Network size={16} className="w-full h-full text-emerald-400" />,
  "Computer Use": <MousePointerClick size={16} className="w-full h-full text-amber-400" />,
  "Voice AI": <AudioWaveform size={16} className="w-full h-full text-sky-400" />,
  "Multimodal AI": <ScanEye size={16} className="w-full h-full text-emerald-400" />,
  "Model Routing": <GitBranch size={16} className="w-full h-full text-neutral-200" />,
  "AI Security": <ShieldCheck size={16} className="w-full h-full text-emerald-400" />,
  "Edge AI": <Smartphone size={16} className="w-full h-full text-sky-400" />,
  "LLM APIs": <Braces size={16} className="w-full h-full text-amber-400" />,
  "Machine Learning": <Activity size={16} className="w-full h-full text-sky-400" />,
};

interface SkillCategory {
  title: string;
  icon: ReactNode;
  spanFull?: boolean;
  skills: { name: string; logo?: ReactNode }[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Systems",
    icon: <Monitor size={20} className="text-white/70" />,
    skills: [
      { name: "Next.js", logo: SkillLogos["Next.js"] },
      { name: "React", logo: SkillLogos["React"] },
      { name: "TypeScript", logo: SkillLogos["TypeScript"] },
      { name: "JavaScript", logo: SkillLogos["JavaScript"] },
      { name: "Tailwind CSS", logo: SkillLogos["Tailwind CSS"] },
      { name: "shadcn/ui", logo: SkillLogos["shadcn/ui"] },
      { name: "Framer Motion", logo: SkillLogos["Framer Motion"] },
      { name: "GSAP", logo: SkillLogos["GSAP"] },
      { name: "HTML/CSS", logo: SkillLogos["HTML/CSS"] },
    ],
  },
  {
    title: "Mobile Architecture",
    icon: <Smartphone size={20} className="text-white/70" />,
    skills: [
      { name: "Kotlin", logo: SkillLogos["Kotlin"] },
      { name: "Jetpack Compose", logo: SkillLogos["Jetpack Compose"] },
      { name: "Flutter", logo: SkillLogos["Flutter"] },
      { name: "React Native", logo: SkillLogos["React"] },
      { name: "Expo", logo: SkillLogos["Expo"] },
      { name: "Android SDK", logo: SkillLogos["Android SDK"] },
    ],
  },
  {
    title: "Backend & Cloud",
    icon: <Database size={20} className="text-white/70" />,
    skills: [
      { name: "Node.js", logo: SkillLogos["Node.js"] },
      { name: "Express.js", logo: SkillLogos["Express.js"] },
      { name: "Python", logo: SkillLogos["Python"] },
      { name: "REST APIs", logo: SkillLogos["REST APIs"] },
      { name: "PostgreSQL", logo: SkillLogos["PostgreSQL"] },
      { name: "SQL", logo: SkillLogos["SQL"] },
      { name: "MongoDB", logo: SkillLogos["MongoDB"] },
      { name: "Prisma", logo: SkillLogos["Prisma"] },
      { name: "AWS", logo: SkillLogos["AWS"] },
      { name: "Firebase", logo: SkillLogos["Firebase"] },
      { name: "Supabase", logo: SkillLogos["Supabase"] },
    ],
  },
  {
    title: "Tools & Deployment",
    icon: <Wrench size={20} className="text-white/70" />,
    skills: [
      { name: "Docker", logo: SkillLogos["Docker"] },
      { name: "Vercel", logo: SkillLogos["Vercel"] },
      { name: "Netlify", logo: SkillLogos["Netlify"] },
      { name: "Git & GitHub", logo: SkillLogos["Git & GitHub"] },
      { name: "Postman", logo: SkillLogos["Postman"] },
      { name: "Linux", logo: SkillLogos["Linux"] },
      { name: "Figma", logo: SkillLogos["Figma"] },
    ],
  },
  {
    title: "AI & ML",
    icon: <Cpu size={20} className="text-white/70" />,
    spanFull: true,
    skills: [
      { name: "Claude Code", logo: SkillLogos["Claude Code"] },
      { name: "OpenAI Codex", logo: SkillLogos["OpenAI Codex"] },
      { name: "Antigravity", logo: SkillLogos["Antigravity"] },
      { name: "Cursor", logo: SkillLogos["Cursor"] },
      { name: "MCP", logo: SkillLogos["MCP"] },
      { name: "Autonomous AI", logo: SkillLogos["Autonomous AI"] },
      { name: "AI Agents", logo: SkillLogos["AI Agents"] },
      { name: "Multi-Agent", logo: SkillLogos["Multi-Agent"] },
      { name: "LangChain", logo: SkillLogos["LangChain"] },
      { name: "RAG", logo: SkillLogos["RAG"] },
      { name: "Computer Use", logo: SkillLogos["Computer Use"] },
      { name: "Voice AI", logo: SkillLogos["Voice AI"] },
      { name: "Multimodal AI", logo: SkillLogos["Multimodal AI"] },
      { name: "Edge AI", logo: SkillLogos["Edge AI"] },
      { name: "AI SDK", logo: SkillLogos["AI SDK"] },
      { name: "LLM APIs", logo: SkillLogos["LLM APIs"] },
      { name: "Model Routing", logo: SkillLogos["Model Routing"] },
      { name: "AI Security", logo: SkillLogos["AI Security"] },
      { name: "Machine Learning", logo: SkillLogos["Machine Learning"] },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="cv-section py-20 sm:py-28 relative border-t border-white/[0.06] overflow-clip">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(closest-side,rgba(255,255,255,0.025),transparent)] pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-5 sm:px-10">
        {/* Normal Sized Header */}
        <div className="mb-12 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-white mb-3">
            Technical Expertise
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 font-light">
            The frameworks and tools I use to build robust digital products.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative p-6 sm:p-8 rounded-3xl bg-white/[0.02] border border-white/[0.06] overflow-hidden group hover:bg-white/[0.03] transition-colors duration-300 ${
                category.spanFull ? "md:col-span-2" : ""
              }`}
            >
              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-white/[0.15] transition-colors">
                  {category.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 sm:gap-3 relative z-10">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    data-skill={skill.name}
                    className="flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-lg bg-[#050505] border border-white/[0.08] hover:border-white/[0.2] transition-colors cursor-default shadow-sm"
                  >
                    {skill.logo && (
                      <div className="w-4 h-4 shrink-0 flex items-center justify-center opacity-95 group-hover:opacity-100 transition-opacity">
                        {skill.logo}
                      </div>
                    )}
                    <span className="text-xs sm:text-sm text-neutral-300 font-medium tracking-tight">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
