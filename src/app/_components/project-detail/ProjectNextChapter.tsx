import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { ProjectDetailPageData } from "@/app/_types/project-detail";
import { NdaArchitecturePlate } from "@/app/_components/ui/NdaArchitecturePlate";

type ProjectNextChapterProps = {
  nextProject: ProjectDetailPageData;
  nextSlug: string;
  nextChapterNumber: string;
  totalChapters?: string;
};

export function ProjectNextChapter({
  nextProject,
  nextSlug,
  nextChapterNumber,
  totalChapters = "07",
}: Readonly<ProjectNextChapterProps>) {
  const isNextNda =
    nextProject.visualMode === "nda-schematic" && Boolean(nextProject.ndaSpec);

  return (
    <section
      aria-labelledby="next-case-study-heading"
      className="border-t border-beige/50 bg-surface-container-low/60 py-12 md:py-20"
    >
      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="flex flex-col gap-4 lg:col-span-7">
            <p className="font-mono text-[12px] tracking-[0.08em] text-ink-muted">
              Next case study · {nextChapterNumber} / {totalChapters}
            </p>

            <h2
              id="next-case-study-heading"
              className="font-display text-3xl font-bold tracking-[-0.02em] text-obsidian sm:text-4xl"
            >
              <Link
                href={`/projects/${nextSlug}`}
                className="inline-flex min-h-11 items-center transition-colors hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
              >
                {nextProject.projectName}
              </Link>
            </h2>

            <p className="max-w-xl font-sans text-[15px] leading-relaxed text-ink-secondary">
              {nextProject.hero.description}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-3">
              <Link
                href={`/projects/${nextSlug}`}
                className="inline-flex min-h-11 items-center gap-2 rounded-[2px] bg-maroon px-5 py-2.5 font-sans text-[14px] font-semibold text-milky-white transition-colors hover:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
              >
                <span>Read {nextProject.projectName}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center rounded-[2px] border border-beige/70 px-5 py-2.5 font-sans text-[14px] font-medium text-ink transition-colors hover:border-maroon hover:text-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
              >
                <span>All {totalChapters} works</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <Link
              href={`/projects/${nextSlug}`}
              aria-label={`Read ${nextProject.projectName} case study`}
              className={`group relative block overflow-hidden border border-beige/40 bg-obsidian transition-colors hover:border-maroon focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon ${
                isNextNda ? "min-h-[190px] sm:aspect-video" : "aspect-video"
              }`}
            >
              {isNextNda && nextProject.ndaSpec ? (
                <NdaArchitecturePlate
                  projectName={nextProject.projectName}
                  spec={nextProject.ndaSpec}
                  variant="compact"
                />
              ) : (
                <Image
                  src={nextProject.hero.image.src}
                  alt={`${nextProject.projectName} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain p-2 transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              )}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
