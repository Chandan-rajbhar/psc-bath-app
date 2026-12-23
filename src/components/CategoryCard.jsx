import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/products?category=${encodeURIComponent(category.name)}`}
      className="group relative rounded-2xl overflow-hidden border border-[#E2E6EE] bg-[#EEF1F7] aspect-[4/3] block"
    >
      <img
        src={category.image}
        alt={category.name}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#121826]/80 via-[#121826]/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-3 flex items-end justify-between gap-2">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-white leading-tight truncate">
            {category.name}
          </h3>
          <p className="text-[11px] text-white/75 mt-0.5">{category.count} Fixtures</p>
        </div>
        <span className="w-6 h-6 rounded-full bg-white/20 backdrop-blur-sm text-white flex items-center justify-center shrink-0 group-hover:bg-[#222B5E] transition-colors">
          <ChevronRight className="w-3.5 h-3.5" />
        </span>
      </div>
    </Link>
  );
}
