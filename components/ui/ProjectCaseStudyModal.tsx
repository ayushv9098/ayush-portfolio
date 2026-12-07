"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { Check, ExternalLink, Lock, X } from "lucide-react";
import { GithubIcon } from "@/components/icons/SocialIcons";

export interface CaseStudyProject {
  title: string;
  badge: string;
  tags: string[];
  link?: string;
  github?: string;
  caseStudy?: {
    summary: string;
    highlights: string[];
    statusNote?: string;
  };
}

interface ProjectCaseStudyModalProps {
  project: CaseStudyProject | null;
  onClose: () => void;
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || typeof HTMLDialogElement === "undefined") return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    let pressedOutside = false;
    const handlePointerDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const handlePointerUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      {...({ closedby: "any" } as Record<string, string>)}
      className="m-auto w-[calc(100%-2rem)] max-w-2xl max-h-[90dvh] overflow-y-auto rounded-3xl bg-[#0a0a0d] border border-white/15 p-0 text-white shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      {project && (
        <div className="p-6 sm:p-8 flex flex-col gap-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 text-neutral-300">
                {project.badge}
              </div>
              <h1
                id={titleId}
                className="text-xl sm:text-2xl font-bold tracking-tight text-white"
              >
                {project.title}
              </h1>
            </div>

            <button
              type="button"
              autoFocus
              onClick={() => dialogRef.current?.close()}
              aria-label="Close case study"
              className="p-2 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-neutral-300 hover:text-white transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Summary */}
          {project.caseStudy?.summary && (
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
              {project.caseStudy.summary}
            </p>
          )}

          {/* Architecture Highlights */}
          {project.caseStudy?.highlights && project.caseStudy.highlights.length > 0 && (
            <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-4 sm:p-5 space-y-3">
              <div className="text-[11px] font-mono uppercase tracking-widest text-neutral-400">
                Architecture &amp; Capabilities
              </div>
              <ul className="space-y-2">
                {project.caseStudy.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300 leading-snug"
                  >
                    <Check size={14} className="text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Stack */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-neutral-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
            <div className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
              {!project.github && (
                <>
                  <Lock size={13} className="text-neutral-500" />
                  <span>
                    {project.caseStudy?.statusNote ?? "Private repository"}
                  </span>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.github && (
                <Link
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-neutral-200 hover:text-white text-xs sm:text-sm font-medium px-5 py-2.5 rounded-full transition-colors"
                >
                  <GithubIcon size={14} />
                  <span>Source Code</span>
                </Link>
              )}

              {project.link && (
                <Link
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white hover:bg-neutral-100 text-neutral-950 text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full transition-all shadow-[0_2px_12px_rgba(255,255,255,0.2)]"
                >
                  <span>Live Demo</span>
                  <ExternalLink size={14} className="stroke-[2.5]" />
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
