"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, ImageOff, Maximize2 } from "lucide-react";
import type { Project } from "@/app/_types/home";
import { NdaArchitecturePlate } from "@/app/_components/ui/NdaArchitecturePlate";
import styles from "./ProjectStage.module.css";

interface ProjectCardProps {
  project: Project;
  chapterNumber: string;
  direction: 1 | -1;
  onCardClick: (project: Project) => void;
}

function ProjectPreview({ project }: { project: Project }) {
  const [imageStatus, setImageStatus] = useState<"loading" | "ready" | "error">("loading");

  if (project.visualMode === "nda-schematic" && project.ndaSpec) {
    return (
      <span className={styles.previewArt} data-status="ready" data-nda="true">
        <NdaArchitecturePlate
          projectName={project.title}
          spec={project.ndaSpec}
          variant="card"
        />
      </span>
    );
  }

  return (
    <span className={styles.previewArt} data-status={imageStatus}>
      {imageStatus !== "error" && (
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1280px) 57vw, 720px"
          className={styles.previewImage}
          onLoad={() => setImageStatus("ready")}
          onError={() => setImageStatus("error")}
          draggable={false}
        />
      )}
      {imageStatus !== "ready" && (
        <span className={styles.imageFallback} role="status">
          {imageStatus === "error" ? <><ImageOff size={28} aria-hidden="true" /><span>Preview unavailable. Open project details.</span></> : "Loading preview…"}
        </span>
      )}
    </span>
  );
}

export function ProjectCard({
  project,
  chapterNumber,
  direction,
  onCardClick,
}: ProjectCardProps) {
  return (
    <article className={styles.project} data-direction={direction} aria-labelledby={`stage-${project.slug}`}>
      <div className={styles.preview}>
        <div className={styles.previewBar}>
          <span>Project preview</span>
          <span className={styles.previewNumber}>{chapterNumber}</span>
        </div>
        <div className={styles.previewViewport} data-nda={project.visualMode === "nda-schematic" ? "true" : undefined}>
          <button
            type="button"
            data-project-preview
            className={styles.previewButton}
            onClick={() => onCardClick(project)}
            aria-label={`Open ${project.title} project details`}
          >
            <ProjectPreview key={project.slug} project={project} />
            <span className={styles.expandHint} aria-hidden="true"><Maximize2 size={17} /> Inspect project</span>
          </button>
        </div>
        <div className={styles.previewFooter}>
          <span>{project.title}</span>
          <span>Click to explore <ArrowUpRight size={14} aria-hidden="true" /></span>
        </div>
      </div>

      <div className={styles.story}>
        <div key={project.slug} className={styles.storyMain}>
          <h3 id={`stage-${project.slug}`} className={styles.title}>{project.title}</h3>
          <p className={styles.projectType}>{project.type}</p>
          <p className={styles.description}>{project.description}</p>
          <dl className={styles.metadata}>
            <div><dt>My role</dt><dd>{project.role}</dd></div>
            <div><dt>Built with</dt><dd>{project.team === "Solo" ? "Independent" : "A team"}</dd></div>
          </dl>
          <ul className={styles.stack} aria-label="Technology stack">
            {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>
        </div>
        <div className={styles.projectActions}>
          <button type="button" className={styles.primaryAction} onClick={() => onCardClick(project)}>
            View project <ArrowUpRight size={19} aria-hidden="true" />
          </button>
          {project.liveUrl && (
            <a className={styles.liveAction} href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live demo <ExternalLink size={15} aria-hidden="true" /><span className={styles.srOnly}> (opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
