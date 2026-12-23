import { ArrowRight } from 'lucide-react';

export default function BrandCard({ brand, onSelect }) {
  return (
    <article className="bg-white rounded-xl border border-[#E2E6EE] overflow-hidden shadow-[0_2px_10px_rgba(18,24,38,0.04)] hover:shadow-[0_6px_18px_rgba(18,24,38,0.08)] hover:border-[#CBD3E1] transition-all">
      <div className="relative h-28 bg-[#EEF1F7] overflow-hidden">
        <img
          src={brand.image}
          alt={brand.name}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121826]/80 via-[#121826]/20 to-transparent" />
        <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
          <div>
            <span className="text-[9px] uppercase tracking-[0.16em] text-white/85 block">
              {brand.origin}
            </span>
            <h3 className="font-serif text-lg font-semibold tracking-[0.14em] text-white leading-tight">
              {brand.name}
            </h3>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white/90 text-[9px] font-semibold uppercase tracking-wider text-[#222B5E] shrink-0">
            Partner
          </span>
        </div>
      </div>

      <div className="p-3">
        <p className="text-[11px] font-semibold text-[#222B5E] mb-0.5 line-clamp-1">
          {brand.specialty}
        </p>
        <p className="text-[11px] text-[#475063] leading-snug line-clamp-2 mb-2.5">
          {brand.description}
        </p>
        <button
          type="button"
          onClick={() => onSelect(brand.name)}
          className="w-full py-2 px-3 rounded-lg bg-[#121826] text-white text-[11px] font-semibold tracking-wide flex items-center justify-center gap-1.5 hover:bg-[#1E263B] active:scale-[0.99] transition"
        >
          <span>View {brand.name} Collection</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>
    </article>
  );
}
