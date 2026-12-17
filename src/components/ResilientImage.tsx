import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackIcon: string;
  fallbackLabel: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackIcon,
  fallbackLabel,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full aspect-[16/10] bg-gradient-to-br from-surface-container-low via-surface-lowest to-surface-container flex flex-col items-center justify-center gap-gutter-sm p-gutter-lg text-center ${className}`}
      >
        <div className="w-14 h-14 rounded-full bg-primary-container border border-primary/30 flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-sm text-primary" aria-hidden="true">
            {fallbackIcon}
          </span>
        </div>
        <span className="font-headline text-title-md text-on-surface">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={`w-full h-auto block object-contain bg-surface-lowest ${className}`}
    />
  );
}
