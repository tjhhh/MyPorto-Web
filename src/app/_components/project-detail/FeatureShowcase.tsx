"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";
import type { ProjectDetailFeature } from "@/app/_types/project-detail";

interface FeatureShowcaseProps {
  features?: ProjectDetailFeature[];
  fallbackImage: string;
  projectName: string;
  visualTitle: string;
}

function ShowcaseImage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  return (
    <div className="relative aspect-video w-full overflow-hidden bg-obsidian-card">
      {status !== "error" && (
        <Image
          key={`${src}-${attempt}`}
          alt={alt}
          src={src}
          fill
          priority={priority}
          sizes="(max-width: 1024px) 100vw, 760px"
          className="object-contain p-2 transition-opacity duration-200 motion-reduce:transition-none"
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
        />
      )}
      {status === "error" && (
        <div
          role="status"
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-cream-dark/80"
        >
          <ImageOff className="h-6 w-6 text-beige" aria-hidden="true" />
          <p className="font-sans text-[13px]">Preview image could not be loaded.</p>
          <button
            type="button"
            onClick={() => {
              setAttempt((prev) => prev + 1);
              setStatus("loading");
            }}
            className="inline-flex min-h-11 cursor-pointer items-center border border-beige/40 px-4 py-2 font-sans text-[13px] font-medium text-milky-white transition-colors hover:border-maroon hover:bg-maroon focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

export function FeatureShowcase({
  features,
  fallbackImage,
  projectName,
  visualTitle,
}: Readonly<FeatureShowcaseProps>) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (!features || features.length === 0) {
    return (
      <figure className="border border-beige/40 bg-obsidian p-3 sm:p-4">
        <ShowcaseImage
          src={fallbackImage}
          alt={`${projectName} showcase preview`}
          priority
        />
        <figcaption className="mt-3 font-sans text-[13px] text-cream-dark/80">
          {visualTitle || `${projectName} production interface`}
        </figcaption>
      </figure>
    );
  }

  const activeFeature = features[activeIdx] || features[0];
  const activeNumber = String(activeIdx + 1).padStart(2, "0");
  const totalCount = String(features.length).padStart(2, "0");

  const goPrev = () =>
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : features.length - 1));
  const goNext = () =>
    setActiveIdx((prev) => (prev < features.length - 1 ? prev + 1 : 0));

  return (
    <div className="w-full">
      {/* Mobile & Tablet (< lg): focused single-column viewer with >=44px controls */}
      <div className="flex flex-col gap-5 lg:hidden">
        <figure className="border border-beige/40 bg-obsidian p-3 text-cream-dark sm:p-4">
          <div className="mb-3 flex items-center justify-between gap-3 border-b border-milky-white/15 pb-2.5">
            <span className="font-mono text-[11px] tabular-nums text-beige">
              {activeNumber} / {totalCount}
            </span>
            <span className="truncate font-sans text-[13px] font-medium text-milky-white">
              {activeFeature.title}
            </span>
          </div>

          <ShowcaseImage
            key={activeFeature.id}
            src={activeFeature.image}
            alt={activeFeature.title}
            priority={activeIdx === 0}
          />

          <div className="mt-3 flex items-center justify-between gap-3 border-t border-milky-white/15 pt-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screen"
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 border border-milky-white/25 px-3 font-sans text-[13px] text-cream-dark transition-colors hover:border-maroon hover:bg-maroon hover:text-milky-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              <span>Prev</span>
            </button>

            <span className="font-mono text-[12px] tabular-nums text-cream-dark/80">
              {activeNumber} / {totalCount}
            </span>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next screen"
              className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1.5 border border-milky-white/25 px-3 font-sans text-[13px] text-cream-dark transition-colors hover:border-maroon hover:bg-maroon hover:text-milky-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige"
            >
              <span>Next</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </figure>

        <div className="border-t border-beige/60 pt-4">
          <h3 className="font-display text-xl font-semibold text-obsidian">
            {activeFeature.title}
          </h3>
          <p className="mt-2 font-sans text-[14px] leading-relaxed text-ink-secondary">
            {activeFeature.description}
          </p>
        </div>
      </div>

      {/* Desktop (>= lg): quiet hairline selector + clean figure viewport */}
      <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">
        <div className="lg:col-span-5">
          <ol className="divide-y divide-beige/60 border-y border-beige/60">
            {features.map((feature, idx) => {
              const isActive = idx === activeIdx;
              const featNum = String(idx + 1).padStart(2, "0");

              return (
                <li key={feature.id}>
                  <button
                    type="button"
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => setActiveIdx(idx)}
                    className={`flex w-full min-h-12 cursor-pointer items-start gap-4 px-3 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-maroon motion-reduce:transition-none ${
                      isActive
                        ? "bg-surface-container-low/80"
                        : "bg-transparent hover:bg-surface-container-low/40"
                    }`}
                  >
                    <span
                      className={`mt-0.5 font-mono text-[12px] tabular-nums ${
                        isActive ? "font-semibold text-maroon" : "text-ink-muted"
                      }`}
                    >
                      {featNum}
                    </span>
                    <div className="min-w-0 flex-1">
                      <span
                        className={`block font-display text-[17px] leading-snug ${
                          isActive
                            ? "font-semibold text-maroon"
                            : "font-medium text-obsidian"
                        }`}
                      >
                        {feature.title}
                      </span>
                      <span className="mt-1.5 block font-sans text-[13px] leading-relaxed text-ink-secondary">
                        {feature.description}
                      </span>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="lg:col-span-7">
          <figure className="border border-beige/40 bg-obsidian p-4 text-cream-dark">
            <ShowcaseImage
              key={activeFeature.id}
              src={activeFeature.image}
              alt={`${projectName}: ${activeFeature.title}`}
              priority={activeIdx === 0}
            />

            <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-milky-white/15 pt-3">
              <div className="min-w-0">
                <span className="font-mono text-[11px] tabular-nums text-beige">
                  {activeNumber} / {totalCount}
                </span>
                <span className="ml-3 font-sans text-[13px] text-milky-white">
                  {activeFeature.title}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous screen"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1 border border-milky-white/25 px-3 font-sans text-[12px] text-cream-dark transition-colors hover:border-maroon hover:bg-maroon hover:text-milky-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next screen"
                  className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1 border border-milky-white/25 px-3 font-sans text-[12px] text-cream-dark transition-colors hover:border-maroon hover:bg-maroon hover:text-milky-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-beige"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
