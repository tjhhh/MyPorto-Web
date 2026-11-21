"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { BrandMonogram } from "@/app/_components/ui/BrandMonogram";
import { useNavbarEffects } from "@/app/_components/home/useNavbarEffects";
import styles from "@/app/_components/home/Navbar.module.css";

const EMPTY_LINKS: { label: string; href: string }[] = [];

export function ArchiveNavbar() {
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { isFloating } = useNavbarEffects({
    links: EMPTY_LINKS,
    headerRef,
    menuButtonRef,
  });

  return (
    <header
      ref={headerRef}
      className={`${styles.header} ${isFloating ? styles.floating : ""}`}
      data-floating={isFloating}
    >
      <div className={styles.shell}>
        <div className={styles.content}>
          <Link
            href="/"
            className={styles.brand}
            aria-label="Muhammad Fauzan - return to Monograph"
          >
            <BrandMonogram size={34} />
            <span>M. Fauzan</span>
          </Link>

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
            <Link href="/" className={styles.resume}>
              <ArrowLeft aria-hidden="true" size={15} />
              <span className="hidden sm:inline">Return to Monograph</span>
              <span className="sm:hidden">Home</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
