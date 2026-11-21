"use client";

import { useEffect, useMemo, useState, type RefObject } from "react";

type NavbarLinkItem = {
  label: string;
  href: string;
};

type UseNavbarEffectsOptions = {
  links: NavbarLinkItem[];
  headerRef: RefObject<HTMLElement | null>;
  menuButtonRef: RefObject<HTMLButtonElement | null>;
};

export function useNavbarEffects({
  links,
  headerRef,
  menuButtonRef,
}: UseNavbarEffectsOptions) {
  const [activeHref, setActiveHref] = useState(links[0]?.href ?? "");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isFloating, setIsFloating] = useState(false);

  const sectionIds = useMemo(
    () => links.map((link) => link.href.replace("#", "")).filter(Boolean),
    [links],
  );

  useEffect(() => {
    let floating = false;
    const updateFloating = () => {
      // Separate thresholds prevent flicker when scrolling near the boundary.
      const next = floating ? window.scrollY > 16 : window.scrollY >= 64;
      if (next !== floating) {
        floating = next;
        setIsFloating(next);
      }
    };

    const frame = requestAnimationFrame(updateFloating);
    window.addEventListener("scroll", updateFloating, { passive: true });
    window.addEventListener("pageshow", updateFloating);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateFloating);
      window.removeEventListener("pageshow", updateFloating);
    };
  }, []);

  useEffect(() => {
    if (!sectionIds.length) return;

    const updateFromHash = () => {
      const hash = window.location.hash;
      if (sectionIds.includes(hash.slice(1))) setActiveHref(hash);
    };

    const frame = requestAnimationFrame(updateFromHash);
    window.addEventListener("hashchange", updateFromHash);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - 96) -
              Math.abs(b.boundingClientRect.top - 96),
          );
        if (visible.length) setActiveHref(`#${visible[0].target.id}`);
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: 0 },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("hashchange", updateFromHash);
    };
  }, [sectionIds]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setIsMobileMenuOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const handleOutsidePress = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !headerRef.current?.contains(event.target)
      ) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutsidePress);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutsidePress);
    };
  }, [isMobileMenuOpen, headerRef, menuButtonRef]);

  return {
    activeHref,
    isFloating,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
  };
}
