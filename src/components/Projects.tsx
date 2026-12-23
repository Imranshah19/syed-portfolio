"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Code2, ExternalLink, FileText, Star } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Project = {
  title: string;
  subtitle: string;
  flagship: boolean;
  description: string;
  metric: string | null;
  tech: string[];
  code: string | null;
  demo: string | null;
  caseStudy?: string;
};

const projects: Project[] = [
  {
    title: "NEXA HR",
    subtitle: "Production HRMS",
    flagship: true,
    description:
      "Full-stack enterprise HRMS covering payroll, attendance, recruitment, performance management, asset tracking, shift scheduling, and global search. Includes MCP server integration and cross-run payroll search.",
    metric: "20+ modules, 10 AI agents",
    tech: ["FastAPI", "Next.js 14", "PostgreSQL", "Redis", "Docker", "TypeScript"],
    code: "https://github.com/Imranshah19/nexa-hr",
    demo: null,
  },
  {
    title: "NEXA HR Expert",
    subtitle: "MCP Server for Claude — HR Policy RAG",
    flagship: false,
    description:
      "Connector-native MCP gateway exposing HR policy Q&A to Claude.ai: OAuth 2.1 + session-token gated tools, Neon Postgres + pgvector semantic search over a Pakistan FBR/EOBI-aware policy corpus, live over a Cloudflare tunnel demo.",
    metric: "7 MCP tools, OAuth-gated",
    tech: ["FastMCP", "Neon Postgres", "pgvector", "OAuth 2.1", "fastembed", "Python"],
    code: null,
    demo: null,
    caseStudy: "/blog/nexa-hr-mcp-server",
  },
  {
    title: "NEXA HR Agents",
    subtitle: "10-Skill AI Agent Suite",
    flagship: false,
    description:
      "Suite of 10 specialized HR AI agents — leave, payroll, recruitment, onboarding, offboarding, attendance, performance, compensation, analytics, and helpdesk — built with the Agent Factory pattern.",
    metric: "35/35 evals passing",
    tech: ["Claude API", "OpenAI Agents SDK", "Python", "Agent Factory", "SKILL.md"],
    code: "https://github.com/Imranshah19",
    demo: null,
  },
  {
    title: "Smart School Management System",
    subtitle: "Multi-Tenant SaaS",
    flagship: false,
    description:
      "Complete multi-tenant school management SaaS (4 phases shipped): admin portal, billing, and AIDA AI assistant. Integrates JazzCash and Stripe for payments.",
    metric: "4 phases shipped",
    tech: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    code: "https://github.com/Imranshah19/smart-school-saas",
    demo: null,
  },
  {
    title: "AI-HRM-UAE AgentFactory",
    subtitle: "UAE Labour Law Compliance",
    flagship: false,
    description:
      "LangGraph-powered agents for UAE labour law compliance: WPS (SIF format), gratuity calculation per Federal Decree-Law 33/2021, and MOHRE compliance checks.",
    metric: "39/39 WPS tests passing",
    tech: ["LangGraph", "Python", "Agent Factory"],
    code: "https://github.com/Imranshah19",
    demo: null,
  },
  {
    title: "LinkedIn AI Profile Audit",
    subtitle: "SaaS Tool",
    flagship: false,
    description:
      "AI-powered SaaS that audits LinkedIn profiles and generates actionable improvement reports. Includes a PDF/DOCX resume builder with JWT authentication and Stripe billing.",
    metric: null,
    tech: ["React/Vite", "FastAPI", "Claude API", "JWT", "Stripe"],
    code: "https://github.com/Imranshah19",
    demo: null,
  },
  {
    title: "AlSyed Autoparts",
    subtitle: "AI Shop Management System",
    flagship: false,
    description:
      "AI-powered shop management system built for a real auto-parts business. Handles inventory, customer service, and daily operations with AI-assisted features.",
    metric: null,
    tech: ["FastAPI", "React/Vite", "Railway", "Vercel"],
    code: "https://github.com/Imranshah19",
    demo: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-background section-padding">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" as const }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Featured Projects
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-blue-400 to-cyan-300 rounded-full mb-10" />
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: (i % 3) * 0.1,
                ease: "easeOut" as const,
              }}
              className={cn(
                "glass card-surface relative overflow-hidden rounded-2xl p-6 flex flex-col gap-4",
                project.flagship && "ring-1 ring-blue-400/30"
              )}
            >
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 to-cyan-300" />

              {/* Header */}
              <div>
                <div className="flex items-start gap-2 mb-1">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-foreground text-base leading-snug">
                        {project.title}
                      </h3>
                      {project.flagship && (
                        <span className="inline-flex items-center gap-1 text-xs font-medium bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-2 py-0.5 rounded-full shrink-0">
                          <Star size={10} />
                          Flagship
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {project.metric && (
                  <span className="inline-block text-xs font-medium text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 px-2.5 py-0.5 rounded-full mt-2 shadow-[0_0_12px_-2px_rgba(52,211,153,0.4)]">
                    ✓ {project.metric}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">
                {project.description}
              </p>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-0.5 rounded-md border border-blue-400/20 bg-blue-500/10 text-blue-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-2 pt-1 border-t border-white/10">
                {project.code && (
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "gap-1.5"
                    )}
                  >
                    <Code2 size={13} />
                    Code
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
                  >
                    <ExternalLink size={13} />
                    Live Demo
                  </a>
                )}
                {project.caseStudy && (
                  <Link
                    href={project.caseStudy}
                    className={cn(buttonVariants({ size: "sm" }), "gap-1.5")}
                  >
                    <FileText size={13} />
                    Case Study
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all repos button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" as const }}
          className="mt-10 flex justify-center"
        >
          <a
            href="https://github.com/Imranshah19"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "gap-2 px-6"
            )}
          >
            <ExternalLink size={16} />
            View All Repositories on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
