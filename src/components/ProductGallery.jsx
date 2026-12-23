import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductGallery({ images = [], alt = 'Product' }) {
  const validImages = images.length > 0 ? images : [];
  const [activeIndex, setActiveIndex] = useState(0);

  if (validImages.length === 0) return null;

  const prev = () =>
    setActiveIndex((i) => (i === 0 ? validImages.length - 1 : i - 1));
  const next = () =>
    setActiveIndex((i) => (i === validImages.length - 1 ? 0 : i + 1));

  return (
    <div className="space-y-3">
      <div className="relative aspect-square bg-[#EEF1F7] rounded-2xl overflow-hidden border border-[#E2E6EE]">
        <img
          src={validImages[activeIndex]}
          alt={`${alt} view ${activeIndex + 1}`}
          className="w-full h-full object-cover"
        />

        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center text-[#121826] shadow-sm"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/85 backdrop-blur-sm flex items-center justify-center text-[#121826] shadow-sm"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-3 inset-x-0 flex justify-center gap-1.5">
              {validImages.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === activeIndex ? 'w-5 bg-[#121826]' : 'w-1.5 bg-white/75'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {validImages.length > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar">
          {validImages.map((src, idx) => (
            <button
              key={src + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition ${
                idx === activeIndex ? 'border-[#222B5E]' : 'border-transparent opacity-70'
              }`}
            >
              <img src={src} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
