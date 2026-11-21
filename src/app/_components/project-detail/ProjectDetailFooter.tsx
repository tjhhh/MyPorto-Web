"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";

type ProjectDetailFooterLink = {
  label: string;
  href: string;
};

type ProjectDetailFooterProps = {
  copyrightLabel: string;
  links: ProjectDetailFooterLink[];
};

export function ProjectDetailFooter({
  copyrightLabel,
  links,
}: Readonly<ProjectDetailFooterProps>) {
  const scrollToTop = () => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-milky-white/10 bg-obsidian py-10 text-cream-dark">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 md:px-8">
        <div className="flex flex-col gap-4 border-b border-milky-white/15 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-sans text-[14px] font-semibold text-milky-white">
              Muhammad Fauzan
            </span>
            <span className="font-mono text-[11px] text-cream-dark/75">
              {copyrightLabel || "Software Engineering Monograph"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="inline-flex min-h-11 items-center px-1 font-sans text-[14px] text-cream-dark/80 transition-colors hover:text-milky-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-beige"
              >
                {link.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-[2px] border border-milky-white/25 px-4 py-2 font-sans text-[13px] font-medium text-milky-white transition-colors hover:border-beige hover:bg-milky-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-beige"
              aria-label="Scroll back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <p className="font-mono text-[11px] text-cream-dark/75">
          © {new Date().getFullYear()} Muhammad Fauzan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
