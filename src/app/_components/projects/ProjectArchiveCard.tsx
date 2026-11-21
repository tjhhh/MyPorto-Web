"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Eye, Globe } from "lucide-react";
import type { Project, ProjectTechIconMap } from "@/app/_types/home";
import { projectsRegistry } from "@/app/_data/projects-registry";
import { NdaArchitecturePlate } from "@/app/_components/ui/NdaArchitecturePlate";

interface ProjectArchiveCardProps {
  project: Project;
  chapterNumber: string;
  techIcons?: ProjectTechIconMap;
  onQuickInspect: (project: Project) => void;
  priority?: boolean;
}

export function ProjectArchiveCard({
  project,
  chapterNumber,
  onQuickInspect,
  priority = false,
}: ProjectArchiveCardProps) {
  const detailData = projectsRegistry[project.slug];
  const metrics = detailData?.hero?.metrics?.slice(0, 2) || [];
  const isNda = project.visualMode === "nda-schematic" && Boolean(project.ndaSpec);

  return (
    <article className="group flex flex-col justify-between border border-beige/50 bg-surface-container-lowest transition-colors duration-200 hover:border-maroon/70">
      <div>
        {/* Clean preview surface (contain fit, no overlays or decorative brackets) */}
        <div
          className={`relative w-full overflow-hidden border-b border-beige/35 ${
            isNda
              ? "min-h-[260px] bg-obsidian"
              : "aspect-[16/10] bg-surface-container-low"
          }`}
        >
          {isNda && project.ndaSpec ? (
            <NdaArchitecturePlate
              projectName={project.title}
              spec={project.ndaSpec}
              variant="card"
            />
          ) : (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 620px"
              priority={priority}
              className="object-contain p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
            />
          )}
        </div>

        {/* Content body */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 font-sans text-[12px] text-ink-muted">
            <span className="font-medium text-maroon">{project.type}</span>
            <span className="font-mono text-[11px] tabular-nums">
              {chapterNumber} · {project.role} · {project.team}
            </span>
          </div>

          <h2 className="mt-2 font-display text-2xl font-bold leading-snug tracking-[-0.02em] text-obsidian sm:text-[26px]">
            <Link
              href={project.detailHref}
              className="inline-flex min-h-11 items-center transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
            >
              {project.title}
            </Link>
          </h2>

          <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-ink-secondary">
            {project.description}
          </p>

          {/* Flat hairline key metrics (no nested boxes) */}
          {metrics.length > 0 && (
            <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-beige/40 pt-4">
              {metrics.map((metric) => (
                <div key={`${project.slug}-${metric.label}`} className="min-w-0">
                  <dt className="font-sans text-[12px] text-ink-muted">{metric.label}</dt>
                  <dd className="mt-0.5 font-display text-base font-semibold tabular-nums text-obsidian">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {/* Hairline-underlined tech tags matching Selected Works */}
          <ul
            aria-label="Technology stack"
            className="mt-5 flex flex-wrap gap-x-4 gap-y-1.5 font-sans text-[12px] text-ink-secondary"
          >
            {project.tags.map((tag) => (
              <li
                key={`${project.slug}-${tag}`}
                className="border-b border-beige/70 pb-0.5"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Touch-friendly footer actions (>=44px targets with clear spacing) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-beige/35 px-5 py-4 sm:px-6">
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href={project.detailHref}
            className="inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-maroon px-4 py-2.5 font-sans text-[13px] font-semibold text-milky-white transition-colors hover:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
          >
            <span>Read case study</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => onQuickInspect(project)}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[2px] border border-beige/70 bg-transparent px-4 py-2.5 font-sans text-[13px] font-medium text-ink transition-colors hover:border-maroon hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Quick inspect</span>
          </button>
        </div>

        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.title} live site (opens in a new tab)`}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-[2px] border border-beige/60 text-ink-secondary transition-colors hover:border-maroon hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
