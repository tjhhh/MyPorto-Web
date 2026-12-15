import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Activity,
  AlertTriangle,
  Bell,
  Calendar,
  Compass,
  Cpu,
  CreditCard,
  Database,
  ExternalLink,
  FileCheck,
  FolderTree,
  Globe,
  Layers,
  Lock,
  Mail,
  Radio,
  RefreshCw,
  Shield,
  Smartphone,
  Terminal,
  Zap,
} from "lucide-react";
import {
  ChallengeExplorer,
  FeatureShowcase,
  ProjectDetailFooter,
  ProjectDetailNavbar,
  ProjectNextChapter,
} from "@/app/_components/project-detail";
import {
  getProjectNavigation,
  projectOrder,
  projectsRegistry,
} from "@/app/_data/projects-registry";
import { NdaArchitecturePlate } from "@/app/_components/ui/NdaArchitecturePlate";

type ProjectDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projectOrder.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsRegistry[slug];

  if (!project) {
    return {
      title: "Project Not Found | Monograph Archive",
    };
  }

  return {
    title: `${project.projectName} | Case Study`,
    description: project.hero.description,
  };
}

function resolveCapabilityIcon(iconName?: string) {
  switch (iconName?.toLowerCase()) {
    case "calendar_today":
    case "calendar":
      return <Calendar className="h-5 w-5" aria-hidden="true" />;
    case "credit_card":
    case "payment":
    case "payments":
      return <CreditCard className="h-5 w-5" aria-hidden="true" />;
    case "mail":
    case "email":
      return <Mail className="h-5 w-5" aria-hidden="true" />;
    case "shield":
    case "security":
      return <Shield className="h-5 w-5" aria-hidden="true" />;
    case "database":
    case "storage":
      return <Database className="h-5 w-5" aria-hidden="true" />;
    case "terminal":
    case "code":
      return <Terminal className="h-5 w-5" aria-hidden="true" />;
    case "lock":
    case "auth":
      return <Lock className="h-5 w-5" aria-hidden="true" />;
    case "zap":
    case "bolt":
    case "speed":
      return <Zap className="h-5 w-5" aria-hidden="true" />;
    case "activity":
    case "monitoring":
      return <Activity className="h-5 w-5" aria-hidden="true" />;
    case "cpu":
    case "chip":
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case "smartphone":
    case "mobile":
      return <Smartphone className="h-5 w-5" aria-hidden="true" />;
    case "globe":
    case "web":
      return <Globe className="h-5 w-5" aria-hidden="true" />;
    case "bell":
    case "notifications":
      return <Bell className="h-5 w-5" aria-hidden="true" />;
    case "refresh":
    case "sync":
      return <RefreshCw className="h-5 w-5" aria-hidden="true" />;
    case "folder":
    case "tree":
      return <FolderTree className="h-5 w-5" aria-hidden="true" />;
    case "compass":
    case "navigation":
    case "explore":
      return <Compass className="h-5 w-5" aria-hidden="true" />;
    case "radio":
    case "wireless":
      return <Radio className="h-5 w-5" aria-hidden="true" />;
    case "file":
    case "document":
      return <FileCheck className="h-5 w-5" aria-hidden="true" />;
    case "alert":
    case "warning":
    case "report_problem":
      return <AlertTriangle className="h-5 w-5" aria-hidden="true" />;
    default:
      return <Layers className="h-5 w-5" aria-hidden="true" />;
  }
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const projectData = projectsRegistry[slug];

  if (!projectData) {
    notFound();
  }

  const { chapterNumber, totalChapters, nextSlug, nextProject } =
    getProjectNavigation(slug);

  const { techStack, capabilities, architecture, challenge } = projectData;

  const inPageNavLinks = [
    { label: "Overview", href: "#overview" },
    ...(challenge ? [{ label: "Challenge", href: "#challenge" }] : []),
    { label: "Pipeline", href: "#pipeline" },
    { label: "Stack", href: "#stack" },
    { label: "Capabilities", href: "#capabilities" },
    ...(projectData.showcase ? [{ label: "Showcase", href: "#showcase" }] : []),
  ];

  const hasLiveUrl = Boolean(
    projectData.hero.primaryAction.href &&
      !projectData.hero.primaryAction.href.includes("github.com") &&
      projectData.hero.primaryAction.href.startsWith("http"),
  );
  const isNdaProject =
    projectData.visualMode === "nda-schematic" && Boolean(projectData.ndaSpec);
  const overviewLead =
    projectData.overview.lead || projectData.overview.paragraphs[0] || "";
  const overviewPillars = projectData.overview.pillars;
  const fallbackOverviewParagraphs = overviewPillars?.length
    ? []
    : projectData.overview.paragraphs.slice(projectData.overview.lead ? 0 : 1);
  const availabilityLabel = isNdaProject
    ? "Protected under NDA"
    : hasLiveUrl
    ? "Live deployment"
    : "Case study archive";

  return (
    <div
      id="top"
      className="min-h-screen bg-background text-foreground selection:bg-maroon selection:text-milky-white"
    >
      <ProjectDetailNavbar
        projectName={projectData.projectName}
        chapterNumber={chapterNumber}
        totalChapters={totalChapters}
        backHref="/#projects"
        backLabel="Monograph Index"
        liveUrl={hasLiveUrl ? projectData.hero.primaryAction.href : null}
        navLinks={inPageNavLinks}
      />

      <main>
        {/* Hero */}
        <section className="border-b border-beige/50 bg-surface-container-low/40 py-10 md:py-16">
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-beige/50 pb-4 font-sans text-[13px] text-ink-muted">
              <span className="font-medium text-maroon">
                {projectData.metadata.category}
              </span>
              <span className="font-mono text-[12px] tabular-nums">
                {chapterNumber} / {totalChapters} · {projectData.metadata.role} ·{" "}
                {projectData.metadata.timeline}
              </span>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-8">
                <h1 className="font-display text-[clamp(2rem,4.4vw,4rem)] font-bold leading-[1.08] tracking-[-0.03em] text-obsidian">
                  {projectData.hero.title}
                </h1>

                <p className="mt-5 max-w-[65ch] font-sans text-[16px] leading-[1.75] text-ink-secondary sm:text-[17px]">
                  {projectData.hero.description}
                </p>

                <ul
                  aria-label="Key topics"
                  className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-sans text-[13px] text-ink-secondary"
                >
                  {projectData.hero.tags.map((tag) => (
                    <li key={tag} className="border-b border-beige/70 pb-0.5">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>

              {hasLiveUrl && (
                <div className="flex lg:col-span-4 lg:justify-end">
                  <a
                    href={projectData.hero.primaryAction.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[2px] bg-maroon px-6 py-3 font-sans text-[14px] font-semibold text-milky-white transition-colors hover:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon sm:w-auto"
                  >
                    <span>
                      {projectData.hero.primaryAction.label || "Launch platform"}
                    </span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* Flat hairline metrics row */}
            {projectData.hero.metrics.length > 0 && (
              <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-beige/50 pt-6 sm:grid-cols-4">
                {projectData.hero.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <dt className="font-sans text-[12px] text-ink-muted">
                      {metric.label}
                    </dt>
                    <dd className="mt-1 font-display text-2xl font-semibold tabular-nums text-obsidian sm:text-[26px]">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {/* Clean hero display figure */}
            <figure className="mt-10">
              {isNdaProject && projectData.ndaSpec ? (
                <div className="min-h-[300px] w-full overflow-hidden border border-beige/40 bg-obsidian md:aspect-video">
                  <NdaArchitecturePlate
                    projectName={projectData.projectName}
                    spec={projectData.ndaSpec}
                    variant="hero"
                  />
                </div>
              ) : (
                <div className="relative aspect-video w-full overflow-hidden border border-beige/40 bg-obsidian">
                  <Image
                    alt={
                      projectData.hero.image.alt ||
                      `${projectData.projectName} interface`
                    }
                    src={projectData.hero.image.src}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    priority
                    className="object-contain p-3 sm:p-4"
                  />
                </div>
              )}
              <figcaption className="mt-2.5 font-sans text-[13px] text-ink-muted">
                {isNdaProject
                  ? `${projectData.projectName} system topology (production UI withheld under NDA).`
                  : `${projectData.projectName} primary production interface.`}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Overview */}
        <section
          id="overview"
          className="scroll-mt-20 border-b border-beige/50 bg-background py-10 md:py-16 lg:py-20"
        >
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-14">
              <div className="min-w-0 lg:col-span-8">
                <p className="font-mono text-[12px] tabular-nums text-maroon">
                  01 · Overview
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-obsidian">
                  {projectData.overview.title || "Overview"}
                </h2>

                {overviewLead && (
                  <p className="mt-5 max-w-[62ch] font-sans text-[16px] leading-[1.7] text-obsidian/90 sm:text-[18px]">
                    {overviewLead}
                  </p>
                )}

                {overviewPillars && overviewPillars.length > 0 ? (
                  <dl className="mt-8 grid grid-cols-1 gap-x-8 gap-y-6 border-t border-beige/60 pt-6 sm:grid-cols-2">
                    {overviewPillars.map((pillar) => (
                      <div key={pillar.tag} className="min-w-0">
                        <dt className="font-mono text-[11px] font-medium text-maroon">
                          {pillar.tag}
                        </dt>
                        <dd className="mt-1.5">
                          <h3 className="font-display text-[17px] font-semibold leading-snug text-obsidian">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 font-sans text-[14px] leading-relaxed text-ink-secondary">
                            {pillar.summary}
                          </p>
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  fallbackOverviewParagraphs.length > 0 && (
                    <div className="mt-6 max-w-[64ch] space-y-5 border-t border-beige/50 pt-6 font-sans text-[15px] leading-[1.75] text-ink-secondary">
                      {fallbackOverviewParagraphs.map((p, index) => {
                        const isChallenge =
                          p.startsWith("THE CHALLENGE:") ||
                          p.startsWith("TANTANGAN:");
                        const isSolution =
                          p.startsWith("THE SOLUTION:") ||
                          p.startsWith("SOLUSI:");
                        let content = p;
                        let label = "";

                        if (isChallenge) {
                          label = "Context";
                          content = p
                            .replace("THE CHALLENGE:", "")
                            .replace("TANTANGAN:", "")
                            .trim();
                        } else if (isSolution) {
                          label = "Approach";
                          content = p
                            .replace("THE SOLUTION:", "")
                            .replace("SOLUSI:", "")
                            .trim();
                        }

                        return (
                          <div key={index} className="min-w-0">
                            {label && (
                              <p className="font-mono text-[11px] font-medium text-maroon">
                                {label}
                              </p>
                            )}
                            <p className={label ? "mt-1.5" : ""}>{content}</p>
                          </div>
                        );
                      })}
                    </div>
                  )
                )}
              </div>

              <aside
                aria-label="Project specifications"
                className="min-w-0 border-t-2 border-maroon bg-surface-container-low/70 p-5 sm:p-6 lg:col-span-4"
              >
                <p className="font-mono text-[11px] font-medium text-maroon">
                  Project dossier
                </p>

                <dl className="mt-4 divide-y divide-beige/50 text-[14px]">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <dt className="text-ink-muted">Role</dt>
                    <dd className="text-right font-semibold text-obsidian">
                      {projectData.metadata.role}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <dt className="text-ink-muted">Timeline</dt>
                    <dd className="text-right font-mono text-[13px] font-medium tabular-nums text-obsidian">
                      {projectData.metadata.timeline}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <dt className="text-ink-muted">Category</dt>
                    <dd className="text-right font-semibold text-obsidian">
                      {projectData.metadata.category}
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3">
                    <dt className="text-ink-muted">Availability</dt>
                    <dd className="text-right font-medium text-obsidian">
                      {availabilityLabel}
                    </dd>
                  </div>
                </dl>

                {challenge && (
                  <div className="mt-4 border-t border-beige/50 pt-4">
                    <a
                      href="#challenge"
                      className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center rounded-[2px] border border-obsidian/20 bg-background px-4 py-2.5 font-sans text-[13px] font-semibold text-obsidian transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-maroon hover:bg-maroon hover:text-milky-white active:bg-maroon-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon motion-reduce:transition-none"
                    >
                      Jump to engineering challenge
                    </a>
                  </div>
                )}
              </aside>
            </div>
          </div>
        </section>

        {/* Key Engineering Challenge (Obsidian Dark Chapter) */}
        {challenge && (
          <section
            id="challenge"
            aria-labelledby="challenge-heading"
            className="scroll-mt-20 border-b border-beige/20 bg-obsidian py-12 text-cream-dark md:py-16 lg:py-20"
          >
            <ChallengeExplorer challenge={challenge} />
          </section>
        )}

        {/* Architecture & Execution Pipeline (1 -> 2 -> 4 hairline grid) */}
        <section
          id="pipeline"
          className="scroll-mt-20 border-b border-beige/50 bg-surface-container-low/40 py-12 md:py-20"
        >
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-obsidian sm:text-4xl">
                {architecture.title || "System Architecture"}
              </h2>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-ink-secondary">
                Execution flow across client interfaces, validation, data
                persistence, and operational delivery.
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
              {architecture.steps.map((step, idx) => {
                const stepNum = String(idx + 1).padStart(2, "0");
                const isCritical = Boolean(step.highlighted);

                return (
                  <li
                    key={step.title}
                    className={`min-w-0 pt-5 ${
                      isCritical
                        ? "border-t-2 border-maroon"
                        : "border-t border-beige/70"
                    }`}
                  >
                    <span
                      className={`font-mono text-[12px] tabular-nums ${
                        isCritical
                          ? "font-semibold text-maroon"
                          : "text-ink-muted"
                      }`}
                    >
                      {stepNum}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-obsidian">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-ink-secondary">
                      {step.body}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* Tech Stack Matrix (1 -> 2 -> 3 hairline grid matching TechStackSection) */}
        <section
          id="stack"
          className="scroll-mt-20 border-b border-beige/50 py-12 md:py-20"
        >
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-obsidian sm:text-4xl">
                Tech Stack
              </h2>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-ink-secondary">
                Core technologies and the specific role each plays in the
                system.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {techStack.map((tech, idx) => {
                const isObject = typeof tech === "object" && tech !== null;
                const category = isObject
                  ? tech.category
                  : tech.includes(":")
                  ? tech.slice(0, tech.indexOf(":")).trim()
                  : `Component ${String(idx + 1).padStart(2, "0")}`;
                const name = isObject
                  ? tech.name
                  : tech.includes(":")
                  ? tech.slice(tech.indexOf(":") + 1).trim()
                  : tech;
                const usage = isObject ? tech.usage : "";

                return (
                  <div
                    key={isObject ? tech.name : tech}
                    className="min-w-0 border-t border-beige/70 pt-5"
                  >
                    <p className="font-sans text-[12px] font-medium text-maroon">
                      {category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold leading-snug text-obsidian">
                      {name}
                    </h3>
                    {usage && (
                      <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-ink-secondary">
                        {usage}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Capabilities (flat 2-col hairline list, no boxed cards) */}
        <section
          id="capabilities"
          className="scroll-mt-20 border-b border-beige/50 bg-surface-container-low/40 py-12 md:py-20"
        >
          <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-obsidian sm:text-4xl">
                Core Capabilities
              </h2>
              <p className="mt-3 font-sans text-[15px] leading-relaxed text-ink-secondary">
                Functional behaviors, reliability safeguards, and operational
                workflows delivered by the system.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-2 md:grid-cols-2">
              {capabilities.map((cap) => (
                <div
                  key={cap.title}
                  className="min-w-0 border-t border-beige/60 py-6"
                >
                  <p className="font-sans text-[12px] font-medium text-maroon">
                    {cap.label}
                  </p>
                  <div className="mt-1.5 flex items-center gap-2.5 text-obsidian">
                    <span className="text-maroon">
                      {resolveCapabilityIcon(cap.icon)}
                    </span>
                    <h3 className="font-display text-xl font-semibold leading-snug">
                      {cap.title}
                    </h3>
                  </div>
                  <p className="mt-2.5 font-sans text-[14px] leading-relaxed text-ink-secondary">
                    {cap.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Interface Showcase (only rendered when real screenshots exist) */}
        {projectData.showcase && (
          <section id="showcase" className="scroll-mt-20 py-12 md:py-20">
            <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
              <div className="mb-10 max-w-2xl">
                <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-obsidian sm:text-4xl">
                  {projectData.showcase.title || "Interface Showcase"}
                </h2>
                <p className="mt-3 font-sans text-[15px] leading-relaxed text-ink-secondary">
                  {projectData.showcase.visualDescription}
                </p>
              </div>

              <FeatureShowcase
                features={projectData.showcase.features}
                fallbackImage={projectData.hero.image.src}
                projectName={projectData.projectName}
                visualTitle={projectData.showcase.visualTitle}
              />
            </div>
          </section>
        )}

        <ProjectNextChapter
          nextProject={nextProject}
          nextSlug={nextSlug}
          nextChapterNumber={String(
            ((projectOrder.indexOf(slug) + 1) % projectOrder.length) + 1,
          ).padStart(2, "0")}
          totalChapters={totalChapters}
        />
      </main>

      <ProjectDetailFooter
        copyrightLabel={projectData.footer.copyrightLabel}
        links={projectData.footer.links}
      />
    </div>
  );
}
