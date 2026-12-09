import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({ src, alt, className = '', fallbackLabel }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-surface-container-low via-secondary-container to-surface-container-high text-primary p-4 text-center ${className}`}
      >
        <div className="w-10 h-10 rounded-lg bg-moss-green/25 text-primary flex items-center justify-center">
          <Leaf className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="text-xs font-semibold text-on-surface-variant line-clamp-2 max-w-[220px]">
          {fallbackLabel || alt}
        </span>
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
