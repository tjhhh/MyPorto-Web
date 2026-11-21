import { Lock } from "lucide-react";
import type { NdaArchitectureSpec } from "@/app/_types/home";

interface NdaArchitecturePlateProps {
  projectName: string;
  spec: NdaArchitectureSpec;
  variant?: "hero" | "modal" | "card" | "compact";
  className?: string;
}

export function NdaArchitecturePlate({
  projectName,
  spec,
  variant = "hero",
  className = "",
}: Readonly<NdaArchitecturePlateProps>) {
  const isCompact = variant === "compact";
  const isCard = variant === "card";
  const isHero = variant === "hero";

  return (
    <div
      className={`flex h-full w-full flex-col justify-between bg-obsidian text-left text-cream-dark ${
        isCompact
          ? "p-5"
          : isCard
          ? "p-5 sm:p-7"
          : isHero
          ? "p-6 sm:p-10 md:p-12"
          : "p-6 sm:p-8"
      } ${className}`}
    >
      {/* Quiet NDA header */}
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.08em] text-beige">
          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Protected under NDA</span>
        </span>
        {!isCompact && (
          <span className="font-mono text-[11px] text-cream-dark/55">
            {projectName}
          </span>
        )}
      </div>

      {/* Main focal statement + clean hairline ledger */}
      {isCompact ? (
        <div className="my-auto py-3">
          <p className="font-display text-lg font-semibold tracking-[-0.02em] text-milky-white">
            {projectName}
          </p>
          <p className="mt-1.5 font-sans text-[13px] leading-relaxed text-cream-dark/75">
            Production UI withheld under company confidentiality.
          </p>
        </div>
      ) : (
        <div className={isHero ? "my-6 sm:my-8" : "my-4 sm:my-5"}>
          <h4
            className={`font-display font-semibold tracking-[-0.02em] text-milky-white ${
              isHero ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
            }`}
          >
            {isHero ? "Architecture overview" : "UI captures withheld"}
          </h4>
          {!isCard && (
            <p className="mt-1.5 max-w-xl font-sans text-[13px] leading-relaxed text-cream-dark/75 sm:text-[14px]">
              {spec.footnote}
            </p>
          )}

          <ol
            className={`divide-y divide-beige/15 border-y border-beige/15 ${
              isHero ? "mt-6 grid sm:grid-cols-2 sm:gap-x-10 sm:divide-y-0" : "mt-4"
            }`}
          >
            {spec.nodes.map((node, index) => (
              <li
                key={node.zone}
                className={`flex items-baseline gap-3 ${
                  isHero
                    ? "border-b border-beige/15 py-3.5 sm:last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0"
                    : "py-2.5"
                }`}
              >
                <span className="w-5 shrink-0 font-mono text-[11px] tabular-nums text-beige/80">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[13px] font-medium leading-snug text-milky-white sm:text-[14px]">
                    {node.title}
                  </p>
                  {!isCard && (
                    <p className="mt-1 font-sans text-[12px] leading-relaxed text-cream-dark/70">
                      {node.detail}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Subtle footer */}
      <p className="font-sans text-[12px] text-cream-dark/60">
        {isCompact
          ? "View architecture dossier"
          : isCard
          ? "Interface screenshots remain private. Open details for full specs."
          : spec.scopeLabel}
      </p>
    </div>
  );
}
