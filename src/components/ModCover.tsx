import { useState } from 'react';
import { Package } from 'lucide-react';

interface ModCoverProps {
  src: string;
  alt: string;
  title: string;
  className?: string;
  aspectClassName?: string;
  objectPosition?: 'top' | 'center';
  priority?: boolean;
}

export function ModCover({
  src,
  alt,
  title,
  className = '',
  aspectClassName = 'aspect-square',
  objectPosition = 'top',
  priority = false,
}: ModCoverProps) {
  const [hasError, setHasError] = useState(false);
  const positionClass = objectPosition === 'center' ? 'object-center' : 'object-top';

  return (
    <div
      className={`relative overflow-hidden bg-[#090908] ${aspectClassName} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${positionClass} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_70%_25%,rgba(200,164,93,0.16),transparent_60%),linear-gradient(135deg,#141411_0%,#0B0B09_100%)] p-6 text-center">
          <Package className="h-8 w-8 text-[#C8A45D]/70" strokeWidth={1.5} />
          <span className="max-w-[220px] text-xs leading-relaxed text-[#A6A295]">
            {title}
          </span>
        </div>
      )}
    </div>
  );
}
