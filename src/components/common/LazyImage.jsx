import { useState } from 'react';

/**
 * LazyImage
 * Wraps a native <img> with native lazy-loading + a soft skeleton
 * fade-in for perceived performance, since flower photography is
 * the heaviest asset type on this site.
 *
 * If the image fails to load (broken link, blocked host, rate-limited
 * CDN, etc.) we fall back to a small inline SVG placeholder instead of
 * leaving the skeleton spinning forever — previously there was no
 * onError handling, so `loaded` never flipped to true and the image
 * slot just stayed blank/pulsing indefinitely.
 */
export default function LazyImage({ src, alt, className = '', ...rest }) {
  const [status, setStatus] = useState('loading'); // 'loading' | 'loaded' | 'error'

  const fallback =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'>
        <rect width='100%' height='100%' fill='#f1efe9'/>
        <text x='50%' y='50%' font-family='sans-serif' font-size='14' fill='#b8b2a1' text-anchor='middle' dy='.3em'>Image unavailable</text>
      </svg>`
    );

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {status === 'loading' && (
        <div className="absolute inset-0 animate-pulse bg-gray-200 dark:bg-surfaceDark" />
      )}
      <img
        src={status === 'error' ? fallback : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setStatus('loaded')}
        onError={() => setStatus('error')}
        className={`w-full h-full object-cover transition-opacity duration-700 ${
          status === 'loading' ? 'opacity-0' : 'opacity-100'
        }`}
        {...rest}
      />
    </div>
  );
}
