"use client";

import { useState } from "react";
import Image from "next/image";
import { User } from "lucide-react";

interface HeroPortraitProps {
  imageSrc: string;
  name: string;
}

export function HeroPortrait({ imageSrc, name }: HeroPortraitProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="rounded-2xl bg-maroon-dark p-2 shadow-[0_22px_45px_-14px_rgba(32,7,11,0.36)] sm:p-2.5">
      <div className="relative aspect-4/5 w-full overflow-hidden rounded-xl bg-surface-container-low">
        {hasError ? (
          <div
            role="status"
            className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center text-ink-secondary"
          >
            <User aria-hidden="true" className="h-10 w-10 text-ink-muted" />
            <p className="font-sans text-base font-semibold text-ink">{name}</p>
            <p className="font-sans text-sm">Portrait unavailable</p>
          </div>
        ) : (
          <Image
            src={imageSrc}
            alt={`Portrait of ${name} outdoors`}
            fill
            sizes="(max-width: 467px) calc(100vw - 48px), (max-width: 639px) 420px, (max-width: 1023px) min(420px, calc(100vw - 64px)), (max-width: 1279px) calc(41.667vw - 47px), 420px"
            preload
            // Frame subject and sunrise cleanly within the 4:5 portrait container without animation.
            className="origin-[50%_68%] scale-125 object-cover object-[50%_68%]"
            onError={() => setHasError(true)}
          />
        )}
      </div>
    </div>
  );
}
