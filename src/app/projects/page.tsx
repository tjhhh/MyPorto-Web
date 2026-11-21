import type { Metadata } from "next";
import { ProjectsArchiveView } from "@/app/_components/projects";
import { ArchiveNavbar } from "@/app/_components/projects/ArchiveNavbar";
import { allProjects, projectTechIcons } from "@/app/_data/home-data";

export const metadata: Metadata = {
  title: "Complete Works Archive | Muhammad Fauzan",
  description:
    "Comprehensive engineering archive of production web platforms, distributed architectures, and mobile applications built by Muhammad Fauzan.",
};

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-maroon selection:text-milky-white">
      <ArchiveNavbar />

      <main>
        <section className="border-b border-beige/50 bg-surface-container-low/60 py-10 md:py-16">
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
            <h1 className="font-display text-[clamp(2.125rem,4.5vw,3.5rem)] font-bold leading-[1.08] tracking-[-0.03em] text-obsidian">
              Complete Works Archive
            </h1>
            <p className="mt-3 max-w-2xl font-sans text-[15px] leading-relaxed text-ink-secondary sm:text-base">
              Production web platforms, distributed backend architectures, and
              mobile applications engineered by Muhammad Fauzan.
            </p>
          </div>
        </section>

        <ProjectsArchiveView projects={allProjects} techIcons={projectTechIcons} />
      </main>

      <footer className="border-t border-milky-white/10 bg-obsidian py-8 text-center font-mono text-[11px] tracking-[0.12em] uppercase text-cream-dark/75">
        <span>© {new Date().getFullYear()} Muhammad Fauzan. All rights reserved.</span>
      </footer>
    </div>
  );
}
