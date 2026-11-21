import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project, ProjectTechIconMap } from "@/app/_types/home";
import { ProjectCarousel } from "./ProjectCarousel";
import styles from "./ProjectStage.module.css";

type ProjectsSectionProps = {
  projects: Project[];
  techIcons: ProjectTechIconMap;
  sectionId?: string;
  title?: string;
  description?: string;
  showViewAllButton?: boolean;
  viewAllHref?: string;
  viewAllLabel?: string;
};

export function ProjectsSection({
  projects,
  techIcons,
  sectionId = "projects",
  title = "Selected Works",
  description = "A curated monograph of production systems, distributed web platforms, and mobile companions.",
  showViewAllButton = true,
  viewAllHref = "/projects",
  viewAllLabel = "View Complete Project Archive",
}: Readonly<ProjectsSectionProps>) {
  return (
    <section id={sectionId} className={styles.section} aria-labelledby={`${sectionId}-title`}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 id={`${sectionId}-title`} className={styles.heading}>{title}</h2>
          <p className={styles.introduction}>{description}</p>
        </div>
        <ProjectCarousel projects={projects} techIcons={techIcons} />
        {showViewAllButton && (
          <div className={styles.archive}>
            <Link href={viewAllHref} className={styles.archiveLink}>
              {viewAllLabel} <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
