"use client";

import { useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import type { ProjectDetailChallenge } from "@/app/_types/project-detail";

type ParsedMechanism = {
  number: string;
  title: string;
  detail: string;
};

type ChallengeExplorerProps = {
  challenge: ProjectDetailChallenge;
};

function parseMechanisms(bullets?: string[]): ParsedMechanism[] {
  if (!bullets || bullets.length === 0) {
    return [];
  }

  return bullets.map((bullet, index) => {
    const number = String(index + 1).padStart(2, "0");
    const colonIndex = bullet.indexOf(":");
    if (colonIndex !== -1) {
      return {
        number,
        title: bullet.slice(0, colonIndex).trim(),
        detail: bullet.slice(colonIndex + 1).trim(),
      };
    }

    return {
      number,
      title: `Mechanism ${number}`,
      detail: bullet.trim(),
    };
  });
}

function stripResultPrefix(result?: string): string {
  if (!result) return "";
  return result.replace(/^Result:\s*/i, "").trim();
}

export function ChallengeExplorer({
  challenge,
}: Readonly<ChallengeExplorerProps>) {
  const mechanisms = parseMechanisms(challenge.bullets);
  const outcomeText = stripResultPrefix(challenge.result);
  const baseId = useId();

  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const [simMode, setSimMode] = useState<"normal" | "failure">("normal");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeMechanism = mechanisms[activeIndex] ?? mechanisms[0];
  const simulation = challenge.flowSimulation;
  const activeSimSteps = simulation
    ? simMode === "normal"
      ? simulation.normalSteps
      : simulation.failureSteps
    : [];

  const handleTabKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    if (mechanisms.length <= 1) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % mechanisms.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + mechanisms.length) % mechanisms.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = mechanisms.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      setActiveIndex(nextIndex);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 md:px-8">
      {/* Header and concise outcome */}
      <div className="grid grid-cols-1 gap-6 border-b border-beige/20 pb-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:pb-10">
        <div className="min-w-0 lg:col-span-7">
          <p className="font-mono text-[12px] tabular-nums text-beige">
            02 · Engineering challenge
          </p>
          <h2
            id="challenge-heading"
            className="mt-3 font-display text-[clamp(1.75rem,3.4vw,2.65rem)] font-bold leading-[1.12] tracking-[-0.025em] text-milky-white"
          >
            {challenge.title}
          </h2>
        </div>

        {outcomeText && (
          <div className="min-w-0 border-t border-beige/30 pt-4 lg:col-span-5 lg:border-t-2 lg:border-maroon-glow lg:pt-4">
            <p className="font-mono text-[11px] text-beige">Outcome</p>
            <p className="mt-2 font-sans text-[14px] leading-relaxed text-milky-white sm:text-[15px]">
              {outcomeText}
            </p>
          </div>
        )}
      </div>

      {/* Problem vs Architecture Approach spread */}
      <div className="grid grid-cols-1 gap-8 border-b border-beige/20 py-8 md:grid-cols-2 md:gap-0 md:py-10">
        <div className="min-w-0 md:pr-8 lg:pr-12">
          <h3 className="font-mono text-[12px] font-medium text-beige">
            Problem
          </h3>
          <p className="mt-3 max-w-[58ch] font-sans text-[15px] leading-[1.75] text-cream-dark">
            {challenge.problem}
          </p>
        </div>

        <div className="min-w-0 border-t border-beige/20 pt-6 md:border-t-0 md:border-l md:border-beige/20 md:pt-0 md:pl-8 lg:pl-12">
          <h3 className="font-mono text-[12px] font-medium text-beige">
            Architecture decision
          </h3>
          <p className="mt-3 max-w-[58ch] font-sans text-[15px] leading-[1.75] text-cream-dark">
            {challenge.solution}
          </p>
        </div>
      </div>

      {/* Interactive engineering mechanisms */}
      {mechanisms.length > 0 && (
        <div
          className={
            simulation
              ? "border-b border-beige/20 py-8 md:py-10"
              : "pt-8 md:pt-10"
          }
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono text-[12px] font-medium text-beige">
              Key mechanisms
            </h3>
            <p className="font-sans text-[13px] text-cream-dark/75">
              Select a mechanism to inspect its implementation detail.
            </p>
          </div>

          {/* Mobile and tablet accordion (< lg) */}
          <div className="mt-5 divide-y divide-beige/20 border-y border-beige/20 lg:hidden">
            {mechanisms.map((item, index) => {
              const isOpen = mobileOpenIndex === index;
              const panelId = `${baseId}-mobile-panel-${index}`;
              const triggerId = `${baseId}-mobile-trigger-${index}`;

              return (
                <div key={item.number} className="min-w-0">
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() =>
                      setMobileOpenIndex((prev) =>
                        prev === index ? null : index,
                      )
                    }
                    className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-milky-white active:bg-obsidian-surface focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-beige motion-reduce:transition-none"
                  >
                    <span className="flex min-w-0 items-baseline gap-3">
                      <span
                        className={`shrink-0 font-mono text-[12px] tabular-nums ${
                          isOpen ? "text-beige" : "text-cream-dark/60"
                        }`}
                      >
                        {item.number}
                      </span>
                      <span
                        className={`font-sans text-[15px] font-semibold leading-snug ${
                          isOpen ? "text-milky-white" : "text-cream-dark"
                        }`}
                      >
                        {item.title}
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-4 w-4 shrink-0 text-beige transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-4 pl-8 pr-2"
                    >
                      <p className="font-sans text-[14px] leading-relaxed text-cream-dark">
                        {item.detail}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop master-detail tablist (>= lg) */}
          <div className="mt-6 hidden lg:grid lg:grid-cols-12 lg:gap-10">
            <div
              role="tablist"
              aria-label="Key engineering mechanisms"
              aria-orientation="vertical"
              className="flex flex-col divide-y divide-beige/15 border-y border-beige/20 lg:col-span-5"
            >
              {mechanisms.map((item, index) => {
                const isSelected = activeIndex === index;
                const tabId = `${baseId}-tab-${index}`;
                const panelId = `${baseId}-panel-${index}`;

                return (
                  <button
                    key={item.number}
                    ref={(el) => {
                      tabRefs.current[index] = el;
                    }}
                    id={tabId}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-controls={panelId}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveIndex(index)}
                    onKeyDown={(event) => handleTabKeyDown(event, index)}
                    className={`flex min-h-12 w-full cursor-pointer items-baseline gap-3.5 px-4 py-3.5 text-left transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-beige motion-reduce:transition-none ${
                      isSelected
                        ? "bg-maroon text-milky-white"
                        : "bg-transparent text-cream-dark hover:bg-obsidian-surface hover:text-milky-white active:bg-obsidian-card"
                    }`}
                  >
                    <span
                      className={`shrink-0 font-mono text-[12px] tabular-nums ${
                        isSelected ? "text-beige" : "text-cream-dark/60"
                      }`}
                    >
                      {item.number}
                    </span>
                    <span className="font-sans text-[14px] font-semibold leading-snug">
                      {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            {activeMechanism && (
              <div
                id={`${baseId}-panel-${activeIndex}`}
                role="tabpanel"
                aria-labelledby={`${baseId}-tab-${activeIndex}`}
                tabIndex={0}
                className="flex min-w-0 flex-col justify-between border border-beige/20 bg-obsidian-surface p-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige lg:col-span-7"
              >
                <div>
                  <p className="font-mono text-[12px] tabular-nums text-beige">
                    Mechanism {activeMechanism.number} /{" "}
                    {String(mechanisms.length).padStart(2, "0")}
                  </p>
                  <h4 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-[-0.02em] text-milky-white">
                    {activeMechanism.title}
                  </h4>
                  <p className="mt-4 max-w-[58ch] font-sans text-[15px] leading-[1.75] text-cream-dark">
                    {activeMechanism.detail}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-beige/15 pt-4 font-mono text-[11px] text-cream-dark/70">
                  <span>Use arrow keys or click to switch mechanisms</span>
                  <span className="tabular-nums text-beige">
                    {activeMechanism.number} /{" "}
                    {String(mechanisms.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Optional interactive release vs failure recovery proof */}
      {simulation && (
        <div className="pt-8 md:pt-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0">
              <h3 className="font-mono text-[12px] font-medium text-beige">
                {simulation.heading}
              </h3>
              <p className="mt-2 max-w-[60ch] font-sans text-[14px] leading-relaxed text-cream-dark">
                {simulation.description}
              </p>
            </div>

            <div
              role="group"
              aria-label="Deployment simulation mode"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                aria-pressed={simMode === "normal"}
                onClick={() => setSimMode("normal")}
                className={`min-h-11 cursor-pointer rounded-[2px] border px-4 py-2 font-mono text-[12px] transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige motion-reduce:transition-none ${
                  simMode === "normal"
                    ? "border-beige bg-milky-white font-semibold text-obsidian hover:bg-beige-pale hover:text-obsidian active:bg-beige"
                    : "border-beige/30 bg-obsidian-surface text-cream-dark hover:border-beige hover:text-milky-white active:bg-obsidian-card"
                }`}
              >
                {simulation.normalLabel}
              </button>
              <button
                type="button"
                aria-pressed={simMode === "failure"}
                onClick={() => setSimMode("failure")}
                className={`min-h-11 cursor-pointer rounded-[2px] border px-4 py-2 font-mono text-[12px] transition-[background-color,border-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige motion-reduce:transition-none ${
                  simMode === "failure"
                    ? "border-maroon-glow bg-maroon font-semibold text-milky-white hover:bg-maroon-glow active:bg-maroon-dark"
                    : "border-beige/30 bg-obsidian-surface text-cream-dark hover:border-beige hover:text-milky-white active:bg-obsidian-card"
                }`}
              >
                {simulation.failureLabel}
              </button>
            </div>
          </div>

          <ol
            aria-live="polite"
            className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {activeSimSteps.map((stage) => {
              const isFail = stage.status === "fail";
              const isRecover = stage.status === "recover";

              const containerClass = isFail
                ? "border-maroon-glow bg-maroon/45"
                : isRecover
                ? "border-beige/60 bg-obsidian-card"
                : "border-beige/20 bg-obsidian-surface";

              const badgeText = isFail
                ? "Healthcheck failed"
                : isRecover
                ? "Auto-rollback"
                : "Passed";

              const badgeClass = isFail
                ? "bg-maroon text-milky-white border border-maroon-glow"
                : isRecover
                ? "bg-milky-white text-obsidian font-semibold"
                : "border border-beige/30 text-beige";

              return (
                <li
                  key={`${simMode}-${stage.step}`}
                  className={`min-w-0 border p-5 transition-colors duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${containerClass}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[12px] tabular-nums text-beige">
                      {stage.step}
                    </span>
                    <span
                      className={`rounded-[2px] px-2 py-0.5 font-mono text-[11px] ${badgeClass}`}
                    >
                      {badgeText}
                    </span>
                  </div>
                  <h4 className="mt-3 font-display text-[17px] font-semibold leading-snug text-milky-white">
                    {stage.label}
                  </h4>
                  <p className="mt-2 font-sans text-[13px] leading-relaxed text-cream-dark">
                    {stage.detail}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </div>
  );
}
