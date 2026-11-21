import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { professionalExperiences } from "@/app/_data/experience-data";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-20 border-b border-beige/35 bg-surface-container-low py-16 md:py-24"
    >
      {/* Preserve incoming links to the former education section. */}
      <span id="education" className="absolute -top-20" aria-hidden="true" />

      <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
        <header className="border-b border-beige/60 pb-8 md:pb-10">
          <h2
            id="experience-heading"
            className="font-display text-[38px] font-bold leading-[1.08] tracking-[-0.02em] text-obsidian sm:text-[48px] md:text-[54px]"
          >
            Experience Dossier
          </h2>
          <p className="mt-4 max-w-2xl font-sans text-[15px] leading-relaxed text-ink-secondary sm:text-base">
            Pengalaman membangun software, menyelesaikan masalah di lapangan,
            dan bekerja bersama tim lintas disiplin.
          </p>
        </header>

        <div className="mx-auto max-w-5xl divide-y divide-beige/60">
          {professionalExperiences.map((experience) => (
            <article
              key={experience.id}
              aria-labelledby={`experience-${experience.id}`}
              className="py-10 md:py-14"
            >
              <header className="flex flex-col justify-between gap-5 md:flex-row md:gap-10">
                <div className="min-w-0 max-w-2xl">
                  <h3
                    id={`experience-${experience.id}`}
                    className="font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-obsidian sm:text-[28px]"
                  >
                    {experience.company}
                  </h3>
                  {experience.institution && (
                    <p className="mt-1 font-sans text-[15px] leading-relaxed text-ink-secondary">
                      {experience.institution}
                    </p>
                  )}
                  <p className="mt-3 flex flex-wrap items-baseline gap-x-2 gap-y-1 font-sans text-[15px] leading-relaxed text-ink-secondary">
                    <span className="font-semibold text-maroon">{experience.role}</span>
                    <span aria-hidden="true">·</span>
                    <span>{experience.type}</span>
                    <span aria-hidden="true">·</span>
                    <span>{experience.location}</span>
                  </p>
                </div>
                <div className="shrink-0 md:pt-1 md:text-right">
                  <p className="font-mono text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                    {experience.period}
                  </p>
                  <p className="mt-1 font-sans text-[13px] leading-relaxed text-ink-muted">
                    {experience.status}
                  </p>
                </div>
              </header>

              <div className="mt-7 max-w-[72ch] font-sans text-[15px] leading-[1.8] text-ink-secondary sm:text-base">
                <h4 className="text-base font-semibold leading-relaxed text-obsidian sm:text-lg">
                  {experience.headline}
                </h4>
                <p className="mt-2">{experience.summary}</p>

                <h5 className="mb-3 mt-6 font-semibold text-obsidian">
                  Kontribusi dan hasil
                </h5>
                <ul className="list-disc space-y-3 pl-5 marker:text-maroon">
                  {experience.contributions.map((contribution) => (
                    <li
                      key={"highlight" in contribution ? contribution.highlight : contribution.title}
                      className="pl-1"
                    >
                      {"highlight" in contribution ? (
                        <>
                          {contribution.before}
                          <strong className="font-semibold text-maroon">
                            {contribution.highlight}
                          </strong>
                          {contribution.after}
                        </>
                      ) : (
                        <>
                          <strong className="font-semibold text-obsidian">
                            {contribution.title}
                          </strong>{" "}
                          {contribution.description}
                        </>
                      )}
                    </li>
                  ))}
                </ul>

                {experience.caseStudy && (
                  <div className="mt-6">
                    <Link
                      href={experience.caseStudy.href}
                      className="inline-flex min-h-11 items-center gap-2 border border-maroon px-4 py-2.5 font-sans text-[14px] font-semibold text-maroon transition-colors duration-200 hover:bg-maroon hover:text-milky-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon"
                    >
                      <span>{experience.caseStudy.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              <details className="group/technical mt-7 border-t border-beige/60">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-sans text-[15px] font-semibold text-maroon transition-colors hover:text-obsidian focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon [&::-webkit-details-marker]:hidden">
                  <span className="group-open/technical:hidden">Lihat detail teknis</span>
                  <span className="hidden group-open/technical:inline">Tutup detail teknis</span>
                  <Plus
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-open/technical:rotate-45 motion-reduce:transition-none"
                  />
                </summary>

                <div className="pb-2 pt-5 font-sans text-[15px] leading-relaxed text-ink-secondary">
                  <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
                    <div>
                      <h5 className="mb-4 font-semibold text-obsidian">Teknologi</h5>
                      <dl className="space-y-4">
                        {experience.techStack.map((group) => (
                          <div key={group.category}>
                            <dt className="text-sm font-medium text-obsidian">{group.category}</dt>
                            <dd className="mt-1 text-sm leading-relaxed">{group.items.join(" · ")}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <div>
                      <h5 className="mb-4 font-semibold text-obsidian">Cara kerja</h5>
                      <ul className="list-disc space-y-3 pl-5 marker:text-beige-muted">
                        {experience.workflows.map((workflow) => (
                          <li key={workflow} className="pl-1 text-sm leading-[1.75]">
                            {workflow}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 border-t border-beige/60 pt-6">
                    <h5 className="mb-4 font-semibold text-obsidian">Metrik pendukung</h5>
                    <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                      {experience.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt className="text-sm font-medium text-obsidian">{metric.label}</dt>
                          <dd className="mt-1 text-sm leading-relaxed">
                            <span className="font-semibold text-maroon">{metric.value}</span>
                            {": "}{metric.desc}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </details>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
