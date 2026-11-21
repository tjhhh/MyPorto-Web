"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project, ProjectTechIconMap } from "@/app/_types/home";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailModal } from "./ProjectDetailModal";
import styles from "./ProjectStage.module.css";

interface ProjectCarouselProps {
  projects: Project[];
  techIcons?: ProjectTechIconMap;
}

export function ProjectCarousel({ projects }: ProjectCarouselProps) {
  const [slide, setSlide] = useState<{ index: number; direction: 1 | -1 }>({ index: 0, direction: 1 });
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const drag = useRef<{ x: number; y: number; pointer: number } | null>(null);
  const suppressClick = useRef(false);
  const total = projects.length;
  const index = slide.index < total ? slide.index : 0;
  const project = projects[index];
  const formatNumber = (value: number) => String(value).padStart(2, "0");

  function move(direction: 1 | -1) {
    if (total < 2) return;
    setSlide((current) => ({ index: ((current.index < total ? current.index : 0) + direction + total) % total, direction }));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (selectedProject || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select, [contenteditable="true"], dialog')) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    suppressClick.current = false;
    if (total < 2 || !event.isPrimary || event.button !== 0 || !(event.target instanceof Element)) return;
    const preview = event.target.closest<HTMLElement>("[data-project-preview]");
    if (!preview) return;
    drag.current = { x: event.clientX, y: event.clientY, pointer: event.pointerId };
    preview.setPointerCapture(event.pointerId);
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    drag.current = null;
    if (!start || start.pointer !== event.pointerId) return;
    const x = event.clientX - start.x;
    const y = event.clientY - start.y;
    // A vertical gesture must remain page scrolling, never a project change.
    if (Math.abs(x) >= 45 && Math.abs(x) > Math.abs(y) * 1.4) {
      suppressClick.current = true;
      move(x < 0 ? 1 : -1);
    } else if (Math.abs(x) > 12 || Math.abs(y) > 12) {
      suppressClick.current = true;
    }
  }

  if (!project) return null;

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label="Selected projects"
      onKeyDown={handleKeyDown}
    >
      <div
        id="selected-project-stage"
        className={styles.stage}
        onPointerDown={handlePointerDown}
        onPointerUp={finishDrag}
        onPointerCancel={() => { drag.current = null; suppressClick.current = true; }}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
            suppressClick.current = false;
          }
        }}
      >
        <ProjectCard
          project={project}
          chapterNumber={formatNumber(index + 1)}
          direction={slide.direction}
          onCardClick={setSelectedProject}
        />
      </div>

      <div className={styles.navigation}>
        <p className={styles.position} aria-live="polite" aria-atomic="true">
          <span className={styles.currentNumber}>{formatNumber(index + 1)}</span>
          <span className={styles.totalNumber}>/ {formatNumber(total)}</span>
          <span className={styles.srOnly}>: {project.title}</span>
        </p>
        <p className={styles.navigationHint}>Explore the collection.<span className={styles.srOnly}> Use left and right arrow keys within this showcase to change projects.</span></p>
        <div className={styles.navButtons}>
          <button type="button" onClick={() => move(-1)} disabled={total < 2} className={styles.navButton} aria-label="Previous project" aria-controls="selected-project-stage">
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => move(1)} disabled={total < 2} className={styles.navButton} aria-label="Next project" aria-controls="selected-project-stage">
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <nav className={styles.projectIndex} aria-label="Choose a project">
        {projects.map((item, itemIndex) => (
          <button
            key={item.slug}
            type="button"
            className={styles.indexItem}
            aria-current={itemIndex === index ? "true" : undefined}
            aria-controls="selected-project-stage"
            onClick={() => {
              if (itemIndex !== index) setSlide({ index: itemIndex, direction: itemIndex > index ? 1 : -1 });
            }}
          >
            <span className={styles.indexNumber}>{formatNumber(itemIndex + 1)}</span>
            <span className={styles.indexTitle}>{item.title}</span>
            <span className={styles.indexType}>
              {item.type.startsWith("Web & Mobile")
                ? "Web & Mobile"
                : item.type.startsWith("Mobile")
                ? "Mobile app"
                : "Website"}
            </span>
          </button>
        ))}
      </nav>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
