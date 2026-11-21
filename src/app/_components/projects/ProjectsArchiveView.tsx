"use client";

import { useId, useMemo, useState } from "react";
import { Layers, Search, X } from "lucide-react";
import type { Project, ProjectTechIconMap } from "@/app/_types/home";
import { ProjectArchiveCard } from "./ProjectArchiveCard";
import { ProjectDetailModal } from "@/app/_components/home/ProjectDetailModal";

type FilterType = "all" | "web" | "mobile";

interface ProjectsArchiveViewProps {
  projects: Project[];
  techIcons?: ProjectTechIconMap;
}

export function ProjectsArchiveView({
  projects,
  techIcons,
}: ProjectsArchiveViewProps) {
  const searchInputId = useId();
  const resultsId = useId();
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const counts = useMemo(
    () => ({
      all: projects.length,
      web: projects.filter((p) => p.type.toLowerCase().includes("web")).length,
      mobile: projects.filter((p) => p.type.toLowerCase().includes("mobile")).length,
    }),
    [projects],
  );

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory =
        activeFilter === "all" ||
        (activeFilter === "web" && p.type.toLowerCase().includes("web")) ||
        (activeFilter === "mobile" && p.type.toLowerCase().includes("mobile"));

      const matchesSearch =
        query === "" ||
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.role.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [projects, activeFilter, searchQuery]);

  const filterTabs: { id: FilterType; label: string; count: number }[] = [
    { id: "all", label: "All Works", count: counts.all },
    { id: "web", label: "Web Applications", count: counts.web },
    { id: "mobile", label: "Mobile Apps", count: counts.mobile },
  ];

  const handleQuickInspect = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const clearFilters = () => {
    setActiveFilter("all");
    setSearchQuery("");
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-12">
      {/* Controls bar: sharp underline tabs + accessible search */}
      <div className="flex flex-col gap-5 border-b border-beige/70 pb-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="-mx-1 overflow-x-auto px-1 [scrollbar-color:var(--beige-warm)_transparent] [scrollbar-width:thin]">
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex w-max min-w-full gap-1"
          >
            {filterTabs.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  aria-controls={resultsId}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex min-h-12 shrink-0 cursor-pointer items-center gap-2 border-b-2 px-3 py-3 font-sans text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-maroon motion-reduce:transition-none sm:gap-2.5 sm:px-4 sm:text-[14px] ${
                    isActive
                      ? "border-maroon text-maroon"
                      : "border-transparent text-ink-secondary hover:border-beige-dark hover:text-obsidian"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-mono text-[12px] font-normal tabular-nums">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative w-full lg:w-72">
          <label htmlFor={searchInputId} className="sr-only">
            Search projects by title, role, or technology
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id={searchInputId}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search tech, title, role..."
            className="min-h-11 w-full rounded-[2px] border border-beige/60 bg-surface-container-lowest py-2.5 pl-9 pr-11 font-sans text-[14px] text-ink placeholder:text-ink-muted focus:border-maroon focus:outline-2 focus:outline-offset-0 focus:outline-maroon"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center text-ink-muted transition-colors hover:text-obsidian focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-maroon"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Quiet status line */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="font-sans text-[13px] text-ink-muted"
        >
          Showing{" "}
          <span className="font-medium tabular-nums text-ink-secondary">
            {filteredProjects.length}
          </span>{" "}
          of <span className="tabular-nums">{projects.length}</span> works
        </p>

        {(activeFilter !== "all" || searchQuery) && (
          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex min-h-11 cursor-pointer items-center gap-1.5 px-2 font-sans text-[13px] font-medium text-maroon underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reset filters</span>
          </button>
        )}
      </div>

      {/* 3-band responsive grid: 1 col (<768px), 2 cols (>=768px) */}
      <div id={resultsId}>
        {filteredProjects.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {filteredProjects.map((project, index) => {
              const originalIndex = projects.findIndex((p) => p.slug === project.slug);
              const chapterNumber = String(originalIndex + 1).padStart(2, "0");

              return (
                <ProjectArchiveCard
                  key={project.slug}
                  project={project}
                  chapterNumber={chapterNumber}
                  onQuickInspect={handleQuickInspect}
                  priority={index < 2}
                />
              );
            })}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center border border-beige/60 bg-surface-container-low/50 p-10 text-center">
            <Layers className="h-8 w-8 text-maroon/70" aria-hidden="true" />
            <h2 className="mt-4 font-display text-xl font-bold text-obsidian">
              No projects matched your search
            </h2>
            <p className="mt-2 max-w-md font-sans text-[14px] leading-relaxed text-ink-secondary">
              No works match the selected category and keyword. Clear filters to view all{" "}
              {projects.length} projects.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex min-h-11 cursor-pointer items-center justify-center rounded-[2px] border border-maroon bg-maroon px-6 py-2.5 font-sans text-[14px] font-semibold text-milky-white transition-colors hover:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
            >
              Reset all filters
            </button>
          </div>
        )}
      </div>

      <ProjectDetailModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        techIcons={techIcons}
      />
    </section>
  );
}
