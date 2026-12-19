import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

interface QuestionImageProps {
  src: string;
  alt: string;
  caption?: string;
}

export function QuestionImage({ src, alt, caption }: QuestionImageProps) {
  const [isZoomed, setIsZoomed] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsZoomed(false);
    setHasError(false);
  }, [src]);

  useEffect(() => {
    if (!isZoomed) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isZoomed]);

  if (hasError) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-xs sm:text-sm text-rose-800">
        Không thể tải hình minh họa ({src}).
      </div>
    );
  }

  return (
    <>
      <figure className="rounded-xl border border-slate-200 bg-slate-50/60 p-3 sm:p-4 space-y-2.5">
        <div className="relative flex justify-center rounded-lg bg-white border border-slate-100 p-3 sm:p-4">
          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            aria-label={`Phóng to hình: ${alt}`}
            className="group relative flex items-center justify-center max-w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded-lg"
          >
            <img
              src={src}
              alt={alt}
              loading="eager"
              onError={() => setHasError(true)}
              className="w-auto max-w-full max-h-[340px] sm:max-h-[400px] h-auto object-contain rounded"
            />
          </button>

          <button
            type="button"
            onClick={() => setIsZoomed(true)}
            className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/95 hover:bg-slate-100 border border-slate-200 text-xs font-medium text-slate-700 shadow-xs transition-colors cursor-pointer"
          >
            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Phóng to</span>
          </button>
        </div>

        {caption ? (
          <figcaption className="text-xs text-slate-600 text-center">
            {caption}
          </figcaption>
        ) : null}
      </figure>

      {isZoomed ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-white rounded-2xl border border-slate-200 p-4 sm:p-6 space-y-3 shadow-xl"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs sm:text-sm font-semibold text-slate-800 truncate">
                {caption || alt}
              </p>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Đóng ảnh phóng to"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center justify-center bg-slate-50 rounded-xl border border-slate-100 p-3 sm:p-5 overflow-auto max-h-[78vh]">
              <img
                src={src}
                alt={alt}
                className="w-auto max-w-full max-h-[70vh] h-auto object-contain rounded"
              />
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
