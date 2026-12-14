import { useState } from 'react';
import { Truck } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackTitle = 'Shree Kanaiya Transport Fleet',
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F2D4A] to-[#1A4267] text-white p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <Truck className="w-8 h-8 text-[#9FADD6] mb-2" aria-hidden="true" />
        <span className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
