"use client";

import { useId, useRef } from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowLeft, ArrowUpRight, Menu, X } from "lucide-react";
import { BrandMonogram } from "@/app/_components/ui/BrandMonogram";
import { useNavbarEffects } from "@/app/_components/home/useNavbarEffects";
import styles from "@/app/_components/home/Navbar.module.css";

type ProjectDetailNavbarLink = {
  label: string;
  href: string;
};

type ProjectDetailNavbarProps = {
  projectName: string;
  navLinks: ProjectDetailNavbarLink[];
  backHref?: string;
  backLabel?: string;
  sectionLabel?: string;
  chapterNumber?: string;
  totalChapters?: string;
  liveUrl?: string | null;
};

export function ProjectDetailNavbar({
  projectName,
  navLinks,
  backHref = "/#projects",
  backLabel = "Monograph Index",
  chapterNumber = "01",
  totalChapters = "07",
  liveUrl,
}: Readonly<ProjectDetailNavbarProps>) {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavId = useId();
  const { activeHref, isFloating, isMobileMenuOpen, setIsMobileMenuOpen } =
    useNavbarEffects({ links: navLinks, headerRef, menuButtonRef });

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${isFloating ? styles.floating : ""}`}
      data-floating={isFloating}
    >
      <div className={styles.shell}>
        <div className={styles.content}>
          <Link
            href="/#projects"
            className={`${styles.brand} min-w-0`}
            aria-label={`${projectName}, Chapter ${chapterNumber} of ${totalChapters} - return to Selected Works`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <BrandMonogram size={34} />
            <span className="max-w-[130px] truncate sm:max-w-[220px]">
              {projectName}
            </span>
          </Link>

          <nav aria-label="Case study sections" className={styles.desktopNav}>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                aria-current={activeHref === link.href ? "location" : undefined}
                className={styles.navLink}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Launch live deployment (opens in a new tab)"
                className={styles.resume}
              >
                <span className="hidden sm:inline">Launch</span>
                <ArrowUpRight aria-hidden="true" size={15} />
              </a>
            )}
            <Link href={backHref} className={styles.resume}>
              <ArrowLeft aria-hidden="true" size={15} />
              <span className="hidden sm:inline">{backLabel}</span>
              <span className="sm:hidden">Back</span>
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={isMobileMenuOpen}
              aria-controls={mobileNavId}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className={styles.menuButton}
            >
              <span>{isMobileMenuOpen ? "Close" : "Menu"}</span>
              {isMobileMenuOpen ? (
                <X aria-hidden="true" size={15} />
              ) : (
                <Menu aria-hidden="true" size={15} />
              )}
            </button>
          </div>
        </div>

        <div
          id={mobileNavId}
          inert={!isMobileMenuOpen}
          className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.menuOpen : ""}`}
        >
          <div className={styles.menuClip}>
            <nav aria-label="Mobile case study navigation" className={styles.mobileNav}>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={activeHref === link.href ? "location" : undefined}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={styles.mobileLink}
                >
                  <span>{link.label}</span>
                  <ArrowDownRight aria-hidden="true" size={16} />
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
