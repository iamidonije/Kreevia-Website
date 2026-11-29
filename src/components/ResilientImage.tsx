import { useState } from 'react';
import { Layers } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  darkSurface?: boolean;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  darkSurface = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 p-8 text-center ${
          darkSurface
            ? 'bg-gradient-to-br from-[#1F1F24] to-[#121214] text-zinc-400'
            : 'bg-gradient-to-br from-[#27272A] to-[#18181B] text-zinc-400'
        } ${className}`}
      >
        <Layers className="h-7 w-7 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium tracking-tight">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
