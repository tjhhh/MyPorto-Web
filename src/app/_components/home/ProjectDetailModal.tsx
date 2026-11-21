"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ImageOff,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { Project, ProjectTechIconMap } from "@/app/_types/home";
import { projectsRegistry } from "@/app/_data/projects-registry";
import { NdaArchitecturePlate } from "@/app/_components/ui/NdaArchitecturePlate";
import styles from "./ProjectDetailModal.module.css";

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
  techIcons?: ProjectTechIconMap;
}

type GalleryImage = { src: string; caption: string };
type Direction = -1 | 1;

function lockPageScroll() {
  const root = document.documentElement;
  const body = document.body;
  const properties = [
    [root, "overflow-x"],
    [root, "overflow-y"],
    [body, "overflow-x"],
    [body, "overflow-y"],
    [body, "padding-right"],
  ] as const;
  const original = properties.map(([element, property]) => ({
    element,
    property,
    value: element.style.getPropertyValue(property),
    priority: element.style.getPropertyPriority(property),
  }));
  const scrollbarWidth = Math.max(0, window.innerWidth - root.clientWidth);
  const bodyPadding = parseFloat(window.getComputedStyle(body).paddingRight) || 0;

  root.style.setProperty("overflow", "hidden");
  body.style.setProperty("overflow", "hidden");
  if (scrollbarWidth > 0) {
    body.style.setProperty("padding-right", `${bodyPadding + scrollbarWidth}px`);
  }

  return () => {
    original.forEach(({ element, property, value, priority }) => {
      if (value) element.style.setProperty(property, value, priority);
      else element.style.removeProperty(property);
    });
  };
}

function useNativeDialog(lockScroll = false) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const unlockScroll = lockScroll ? lockPageScroll() : undefined;

    // The native top layer escapes the carousel's transformed ancestors.
    dialog.showModal();
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      dialog.close();
      unlockScroll?.();
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
  }, [lockScroll]);

  return { dialogRef, closeButtonRef };
}

function useViewerControls(onMove: (direction: Direction) => void) {
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  function onKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (
      event.defaultPrevented ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      (event.target instanceof HTMLElement &&
        event.target.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"]), [role="textbox"]',
        ))
    ) return;

    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      event.stopPropagation();
      onMove(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function onTouchStart(event: TouchEvent<HTMLElement>) {
    touchStart.current = event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY }
      : null;
  }

  function onTouchMove(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    if (!start) return;
    if (event.touches.length !== 1) {
      touchStart.current = null;
      return;
    }
    const x = Math.abs(event.touches[0].clientX - start.x);
    const y = Math.abs(event.touches[0].clientY - start.y);
    if (y > 10 && y > x) touchStart.current = null;
  }

  function onTouchEnd(event: TouchEvent<HTMLElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || event.touches.length || event.changedTouches.length !== 1) return;
    const x = event.changedTouches[0].clientX - start.x;
    const y = event.changedTouches[0].clientY - start.y;
    if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.4) {
      onMove(x < 0 ? 1 : -1);
    }
  }

  return {
    onKeyDown,
    onTouchStart,
    onTouchMove,
    onTouchEnd,
    onTouchCancel: () => { touchStart.current = null; },
  };
}

function PreviewImage({
  image,
  projectTitle,
  compact = false,
  enlarged = false,
}: {
  image: GalleryImage;
  projectTitle: string;
  compact?: boolean;
  enlarged?: boolean;
}) {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  return (
    <span className={styles.imageFrame} data-status={status} aria-busy={status === "loading"}>
      {status !== "error" && (
        <Image
          key={attempt}
          src={image.src}
          alt={compact ? "" : `${projectTitle} — ${image.caption}`}
          fill
          sizes={compact ? "88px" : enlarged ? "100vw" : "(max-width: 900px) 100vw, (max-width: 1504px) 58vw, 864px"}
          loading={compact ? "lazy" : "eager"}
          className={styles.image}
          onLoad={() => setStatus("ready")}
          onError={() => setStatus("error")}
          draggable={false}
        />
      )}
      {status === "loading" && (
        <span className={styles.imageMessage} role={compact ? undefined : "status"}>
          {compact ? null : "Loading image…"}
        </span>
      )}
      {status === "error" && (
        <span className={styles.imageMessage} role={compact ? undefined : "status"}>
          <ImageOff size={compact ? 18 : 28} aria-hidden="true" />
          {!compact && (
            <>
              <span>This image couldn’t be loaded.</span>
              <button
                type="button"
                className={styles.retryButton}
                onClick={() => {
                  setAttempt((value) => value + 1);
                  setStatus("loading");
                }}
              >
                Try again
              </button>
            </>
          )}
        </span>
      )}
    </span>
  );
}

function ImageNavigation({ total, onMove }: {
  total: number;
  onMove: (direction: Direction) => void;
}) {
  return (
    <>
      <button
        type="button"
        className={styles.iconButton}
        onClick={() => onMove(-1)}
        disabled={total < 2}
        aria-label="Previous image"
      >
        <ChevronLeft size={20} aria-hidden="true" />
      </button>
      <button
        type="button"
        className={styles.iconButton}
        onClick={() => onMove(1)}
        disabled={total < 2}
        aria-label="Next image"
      >
        <ChevronRight size={20} aria-hidden="true" />
      </button>
    </>
  );
}

function ZoomViewer({
  image,
  projectTitle,
  index,
  total,
  direction,
  onMove,
  onClose,
}: {
  image: GalleryImage;
  projectTitle: string;
  index: number;
  total: number;
  direction: Direction;
  onMove: (direction: Direction) => void;
  onClose: () => void;
}) {
  const { dialogRef, closeButtonRef } = useNativeDialog();
  const controls = useViewerControls(onMove);
  const titleId = useId();
  const captionId = useId();

  return (
    <dialog
      ref={dialogRef}
      className={`${styles.dialog} ${styles.zoomDialog}`}
      aria-labelledby={titleId}
      aria-describedby={captionId}
      onCancel={(event) => {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      }}
      onKeyDown={controls.onKeyDown}
    >
      <header className={styles.topbar}>
        <h3 id={titleId} className={styles.zoomTitle}>{projectTitle} — enlarged preview</h3>
        <button ref={closeButtonRef} type="button" className={styles.closeButton} onClick={onClose}>
          <span>Close zoom</span>
          <ZoomOut size={20} aria-hidden="true" />
        </button>
      </header>
      <figure className={styles.zoomFigure}>
        <div
          className={styles.zoomViewport}
          tabIndex={0}
          role="group"
          aria-label="Enlarged image viewer. Use left and right arrow keys to change images."
          onTouchStart={controls.onTouchStart}
          onTouchMove={controls.onTouchMove}
          onTouchEnd={controls.onTouchEnd}
          onTouchCancel={controls.onTouchCancel}
        >
          <div key={image.src} className={styles.slide} data-direction={direction}>
            <PreviewImage image={image} projectTitle={projectTitle} enlarged />
          </div>
        </div>
        <figcaption className={styles.galleryFooter}>
          <span id={captionId} className={styles.caption} aria-live="polite" aria-atomic="true">
            <span>{image.caption}</span>
            <span className={styles.count}>{index + 1} / {total}</span>
          </span>
          <span className={styles.viewerActions}>
            <ImageNavigation total={total} onMove={onMove} />
          </span>
        </figcaption>
      </figure>
    </dialog>
  );
}

function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const { dialogRef, closeButtonRef } = useNativeDialog(true);
  const [slide, setSlide] = useState<{ index: number; direction: Direction }>({ index: 0, direction: 1 });
  const [isZoomed, setIsZoomed] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const backdropPressed = useRef(false);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const overviewId = useId();
  const viewerHintId = useId();
  const detail = projectsRegistry[project.slug];
  const features = detail?.showcase?.features ?? [];
  const highlights = (features.length ? features : detail?.capabilities ?? [])
    .filter((feature, index, items) => items.findIndex((item) => item.title === feature.title) === index)
    .slice(0, 3);
  const fallbackHighlights = highlights.length ? [] : (project.coreCapabilities ?? []).slice(0, 3);
  const images: GalleryImage[] = [];

  function addImage(src: string, caption: string) {
    if (src?.trim() && !images.some((image) => image.src === src)) images.push({ src, caption });
  }
  addImage(project.image, "Project preview");
  features.forEach((feature) => addImage(feature.image, feature.title));
  project.appPreviewImages?.forEach((src, index) => addImage(src, `App preview ${index + 1}`));

  const activeImage = images[slide.index];
  const total = images.length;

  useEffect(() => () => {
    if (closeTimer.current !== null) clearTimeout(closeTimer.current);
  }, []);

  useEffect(() => {
    const strip = thumbnailsRef.current;
    const selected = strip?.querySelector<HTMLElement>('[aria-current="true"]');
    if (!strip || !selected) return;
    if (selected.offsetLeft < strip.scrollLeft) strip.scrollLeft = selected.offsetLeft;
    else if (selected.offsetLeft + selected.offsetWidth > strip.scrollLeft + strip.clientWidth) {
      strip.scrollLeft = selected.offsetLeft + selected.offsetWidth - strip.clientWidth;
    }
  }, [slide.index]);

  function moveImage(direction: Direction) {
    if (total < 2 || isClosing) return;
    setSlide((current) => ({ index: (current.index + direction + total) % total, direction }));
  }
  const controls = useViewerControls(moveImage);

  function requestClose() {
    if (closeTimer.current !== null) return;
    const finish = () => {
      dialogRef.current?.close();
      onClose();
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setIsClosing(true);
    closeTimer.current = setTimeout(finish, 200);
  }

  function isBackdrop(event: PointerEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return false;
    const rect = event.currentTarget.getBoundingClientRect();
    return event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom;
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      data-closing={isClosing}
      aria-labelledby={titleId}
      aria-describedby={overviewId}
      onCancel={(event) => {
        event.preventDefault();
        if (isZoomed) setIsZoomed(false);
        else requestClose();
      }}
      onPointerDown={(event) => { backdropPressed.current = isBackdrop(event); }}
      onClick={(event) => {
        if (event.target === event.currentTarget && backdropPressed.current) requestClose();
        backdropPressed.current = false;
      }}
    >
      <header className={styles.topbar}>
        <span className={styles.projectType}>{project.type}</span>
        <button ref={closeButtonRef} type="button" className={styles.closeButton} onClick={requestClose}>
          <span>Close</span>
          <X size={20} aria-hidden="true" />
        </button>
      </header>

      <div className={styles.body}>
        <section
          className={styles.gallery}
          aria-label={`${project.title} image gallery`}
          aria-roledescription="carousel"
          onKeyDown={controls.onKeyDown}
        >
          <figure className={styles.figure}>
            <div
              className={styles.viewport}
              tabIndex={0}
              role="group"
              aria-label="Project image viewer"
              aria-describedby={viewerHintId}
              onTouchStart={controls.onTouchStart}
              onTouchMove={controls.onTouchMove}
              onTouchEnd={controls.onTouchEnd}
              onTouchCancel={controls.onTouchCancel}
            >
              {activeImage ? (
                <div key={activeImage.src} className={styles.slide} data-direction={slide.direction}>
                  <PreviewImage image={activeImage} projectTitle={project.title} />
                </div>
              ) : project.visualMode === "nda-schematic" && project.ndaSpec ? (
                <NdaArchitecturePlate
                  projectName={project.title}
                  spec={project.ndaSpec}
                  variant="modal"
                />
              ) : (
                <p className={styles.emptyGallery}>No preview images are available for this project.</p>
              )}
            </div>
            <figcaption className={styles.galleryFooter}>
              <span className={styles.caption} aria-live="polite" aria-atomic="true">
                <span>
                  {activeImage?.caption ??
                    (project.visualMode === "nda-schematic"
                      ? "System topology (UI withheld under NDA)"
                      : "Project preview")}
                </span>
                <span className={styles.count}>
                  {total ? `${slide.index + 1} / ${total}` : project.visualMode === "nda-schematic" ? "NDA" : "0 / 0"}
                </span>
              </span>
              <span className={styles.viewerActions}>
                <ImageNavigation total={total} onMove={moveImage} />
                <button
                  type="button"
                  className={styles.iconButton}
                  onClick={() => setIsZoomed(true)}
                  disabled={!activeImage || isClosing}
                  aria-label="Enlarge current image"
                >
                  <ZoomIn size={20} aria-hidden="true" />
                </button>
              </span>
            </figcaption>
          </figure>
          <p id={viewerHintId} className={styles.srOnly}>
            Use left and right arrow keys or swipe horizontally to change images.
          </p>
          {total > 1 && (
            <div ref={thumbnailsRef} className={styles.thumbnails} role="group" aria-label="Choose an image">
              {images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={styles.thumbnail}
                  aria-label={`View image ${index + 1}: ${image.caption}`}
                  aria-current={index === slide.index ? "true" : undefined}
                  onClick={() => {
                    if (!isClosing && index !== slide.index) {
                      setSlide({ index, direction: index > slide.index ? 1 : -1 });
                    }
                  }}
                >
                  <PreviewImage image={image} projectTitle={project.title} compact />
                </button>
              ))}
            </div>
          )}
        </section>

        <section className={styles.info} aria-labelledby={titleId}>
          <div className={styles.infoScroll}>
            <h2 id={titleId} className={styles.projectTitle}>{project.title}</h2>
            <section className={styles.overview} aria-labelledby={`${titleId}-overview`}>
              <h3 id={`${titleId}-overview`}>Overview</h3>
              <p id={overviewId}>{project.description}</p>
            </section>
            <dl className={styles.metadata}>
              <div><dt>Role</dt><dd>{project.role}</dd></div>
              <div><dt>Team</dt><dd>{project.team}</dd></div>
            </dl>
            {(highlights.length > 0 || fallbackHighlights.length > 0) && (
              <section className={styles.infoSection} aria-labelledby={`${titleId}-highlights`}>
                <h3 id={`${titleId}-highlights`}>Feature highlights</h3>
                <ul className={styles.highlights}>
                  {highlights.map((feature) => (
                    <li key={feature.title}>
                      <h4>{feature.title}</h4>
                      <p>{feature.description}</p>
                    </li>
                  ))}
                  {fallbackHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </section>
            )}
            {project.tags.length > 0 && (
              <section className={styles.infoSection} aria-labelledby={`${titleId}-stack`}>
                <h3 id={`${titleId}-stack`}>Stack</h3>
                <ul className={styles.stack}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </section>
            )}
          </div>
          <footer className={styles.actions}>
            <Link href={project.detailHref} onClick={requestClose} className={styles.primaryAction}>
              <span>View case study</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.secondaryAction}>
                <span>Live demo<span className={styles.srOnly}> (opens in a new tab)</span></span>
                <ExternalLink size={16} aria-hidden="true" />
              </a>
            )}
          </footer>
        </section>
      </div>
      {isZoomed && activeImage && (
        <ZoomViewer
          image={activeImage}
          projectTitle={project.title}
          index={slide.index}
          total={total}
          direction={slide.direction}
          onMove={moveImage}
          onClose={() => setIsZoomed(false)}
        />
      )}
    </dialog>
  );
}

export function ProjectDetailModal({ project, isOpen, onClose }: ProjectDetailModalProps) {
  if (!isOpen || !project) return null;
  return <ProjectDialog key={project.slug} project={project} onClose={onClose} />;
}
