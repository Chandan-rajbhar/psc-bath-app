import { Link } from 'react-router-dom';
import { Heart, ArrowUpRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';

export default function ProductCard({ product, compact = false }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(product.id);

  return (
    <article
      className="group bg-white border border-[#E2E6EE] rounded-xl overflow-hidden flex flex-col transition-all duration-200 shadow-[0_2px_10px_rgba(18,24,38,0.04)] hover:shadow-[0_6px_18px_rgba(18,24,38,0.08)] hover:border-[#CBD3E1]"
    >
      <div
        className={`relative bg-[#F1F3F8] overflow-hidden ${compact ? 'aspect-[3/2]' : 'aspect-[4/3]'
          }`}
      >
        <Link to={`/products/${product.id}`} className="block w-full h-full">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute rounded-full flex items-center justify-center backdrop-blur-md transition active:scale-90 ${compact ? 'top-1.5 right-1.5 w-6.5 h-6.5' : 'top-2 right-2 w-7 h-7'
            } ${saved
              ? 'bg-[#222B5E] text-white shadow-sm'
              : 'bg-white/90 text-[#3B4354] hover:bg-white shadow-xs'
            }`}
        >
          <Heart
            className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'}
            fill={saved ? 'currentColor' : 'none'}
            strokeWidth={1.9}
          />
        </button>

        <span
          className={`absolute backdrop-blur-sm font-semibold tracking-wider uppercase border border-[#E2E6EE]/80 rounded-md bg-white/90 text-[#222B5E] ${compact
              ? 'bottom-1.5 left-1.5 px-1.5 py-0.5 text-[8.5px]'
              : 'bottom-1.5 left-1.5 px-1.5 py-0.5 text-[9px]'
            }`}
        >
          {product.brand}
        </span>
      </div>

      <Link
        to={`/products/${product.id}`}
        className={`flex flex-col flex-1 justify-between ${compact ? 'p-2' : 'p-2.5'}`}
      >
        <div>
          <p
            className={`font-medium tracking-wider text-[#6D7688] uppercase truncate ${compact ? 'text-[8.5px] mb-0.5' : 'text-[9px] mb-0.5'
              }`}
          >
            REF: {product.sku}
          </p>
          <h3
            className={`font-semibold text-[#121826] leading-snug line-clamp-2 group-hover:text-[#222B5E] transition-colors ${compact ? 'text-[11.5px]' : 'text-xs'
              }`}
          >
            {product.name}
          </h3>
        </div>

        {!compact && (
          <div className="mt-2 pt-1.5 border-t border-[#EAEDF4] flex items-center justify-between">
            <span className="inline-flex items-center gap-1 font-semibold text-[#121826] group-hover:text-[#222B5E] transition-colors text-[11px]">
              <span>View </span>
              <ArrowUpRight className="w-3 h-3 text-[#222B5E]" />
            </span>
            <span className="text-[#6D7688] truncate text-[9.5px] max-w-[84px]">
              {product.category}
            </span>
          </div>
        )}
      </Link>
    </article>
  );
}
