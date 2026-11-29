import { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

interface BrandLogoProps {
  variant?: 'primary' | 'white';
  size?: 'sm' | 'md';
}

/**
 * Displays Kreevia's supplied horizontal logo lockup cropped cleanly to its
 * optical content bounds inside the 500x500 transparent canvas.
 */
export function BrandLogo({ variant = 'primary', size = 'md' }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const src =
    variant === 'white'
      ? BRAND_CONFIG.logos.whiteOnDark
      : BRAND_CONFIG.logos.primaryOnDark;

  if (imageFailed) {
    return (
      <span className="font-[var(--font-display)] text-[1.35rem] font-bold tracking-tight text-white whitespace-nowrap shrink-0">
        kreevia<span className="text-[#FDB415]">.</span>
      </span>
    );
  }

  const containerClass = size === 'sm' ? 'h-7 w-[124px]' : 'h-8 w-[142px]';
  const imgClass =
    size === 'sm'
      ? 'h-[150px] w-[150px] -translate-x-[48%] -translate-y-1/2'
      : 'h-[172px] w-[172px] -translate-x-[48%] -translate-y-1/2';

  return (
    <span className={`relative inline-block overflow-hidden shrink-0 ${containerClass}`}>
      <img
        src={src}
        alt={BRAND_CONFIG.name}
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className={`pointer-events-none absolute top-1/2 left-1/2 max-w-none select-none object-contain ${imgClass}`}
      />
    </span>
  );
}

interface BrandIconMarkProps {
  className?: string;
}

/**
 * Displays Kreevia's standalone golden amber icon mark.
 */
export function BrandIconMark({ className = 'h-7 w-7' }: BrandIconMarkProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-md bg-[#FDB415] font-[var(--font-display)] text-sm font-bold text-[#121214] ${className}`}
      >
        K
      </span>
    );
  }

  return (
    <span className={`relative inline-block overflow-hidden shrink-0 ${className}`}>
      <img
        src={BRAND_CONFIG.logos.iconAmber}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setImageFailed(true)}
        className="h-full w-full scale-[1.35] object-contain"
      />
    </span>
  );
}
