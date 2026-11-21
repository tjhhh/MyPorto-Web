"use client";

import { useId, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Menu, X } from "lucide-react";
import type { NavLink } from "@/app/_types/home";
import { BrandMonogram } from "@/app/_components/ui/BrandMonogram";
import { useNavbarEffects } from "./useNavbarEffects";
import styles from "./Navbar.module.css";

type NavbarProps = {
  links: NavLink[];
};

export function Navbar({ links }: Readonly<NavbarProps>) {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavId = useId();
  const { activeHref, isFloating, isMobileMenuOpen, setIsMobileMenuOpen } =
    useNavbarEffects({ links, headerRef, menuButtonRef });

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${isFloating ? styles.floating : ""}`}
      data-floating={isFloating}
    >
      <div className={styles.shell}>
        <div className={styles.content}>
          <a
            href="#about"
            className={styles.brand}
            aria-label="Muhammad Fauzan - back to About"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <BrandMonogram size={34} />
            <span>M. Fauzan</span>
          </a>

          <nav aria-label="Main navigation" className={styles.desktopNav}>
            {links.map((link) => (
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
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume (opens in a new tab)"
              className={styles.resume}
            >
              <span>Resume</span>
              <ArrowUpRight aria-hidden="true" size={15} />
            </a>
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
              {isMobileMenuOpen ? <X aria-hidden="true" size={15} /> : <Menu aria-hidden="true" size={15} />}
            </button>
          </div>
        </div>

        <div
          id={mobileNavId}
          inert={!isMobileMenuOpen}
          className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.menuOpen : ""}`}
        >
          <div className={styles.menuClip}>
            <nav aria-label="Mobile navigation" className={styles.mobileNav}>
              {links.map((link) => (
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
