import { Download } from 'lucide-react';
import { brands } from '../data/brands';

const FALLBACK_IMAGE =
  'https://pscbath.com/wp-content/uploads/2025/01/290337-Idea.Sense-BS13-V01-e1721921038176-edited.jpg';

export default function ResourceCard({ resource, onPreview }) {
  const brandMatch = brands.find(
    (b) => b.name.toUpperCase() === resource.brand.toUpperCase()
  );
  const thumbSrc = resource.image || brandMatch?.image || FALLBACK_IMAGE;

  return (
    <article className="group bg-white rounded-2xl border border-[#E2E6EE] p-2.5 flex items-center gap-3 shadow-[0_2px_10px_rgba(18,24,38,0.04)] hover:shadow-[0_6px_16px_rgba(18,24,38,0.08)] hover:border-[#CBD3E1] transition-all">
      <button
        type="button"
        onClick={() => onPreview(resource)}
        className="flex items-center gap-3 min-w-0 flex-1 text-left focus:outline-none"
      >
        <div className="w-16 h-16 rounded-xl bg-[#F1F3F8] overflow-hidden shrink-0 border border-[#E2E6EE]">
          <img
            src={thumbSrc}
            alt={resource.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="text-[13px] font-semibold text-[#121826] leading-snug line-clamp-2 group-hover:text-[#222B5E] transition-colors">
            {resource.title}
          </h3>
          <p className="text-[11px] text-[#6D7688] mt-1 truncate">
            PDF • {resource.type} • {resource.year}
          </p>
        </div>
      </button>

      <a
        href={resource.url}
        target="_blank"
        rel="noopener noreferrer"
        download
        aria-label={`Download ${resource.title}`}
        className="w-9 h-9 rounded-full bg-[#EEF1F7] border border-[#E2E6EE] text-[#222B5E] flex items-center justify-center shrink-0 hover:bg-[#222B5E] hover:text-white hover:border-[#222B5E] active:scale-95 transition"
      >
        <Download className="w-4 h-4" strokeWidth={1.85} />
      </a>
    </article>
  );
}
