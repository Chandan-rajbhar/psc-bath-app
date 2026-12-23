import { Heart, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import EmptyState from '../components/EmptyState';

export default function Wishlist() {
  const { wishlistIds, clearWishlist } = useWishlist();

  const savedProducts = wishlistIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <div className="px-4 py-4 space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
            Saved Collection
          </p>
          <h1 className="font-serif text-2xl font-semibold text-[#121826]">
            My Wishlist ({savedProducts.length})
          </h1>
        </div>

        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={clearWishlist}
            className="inline-flex items-center gap-1 text-xs font-medium text-[#6D7688] hover:text-red-700 transition"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <EmptyState
          icon={Heart}
          title="Your Wishlist is Empty"
          description="Save freestanding bathtubs, towel warmers, and architectural fittings to compare finishes and request quotes."
          actionLabel="Explore Fixtures"
          actionTo="/products"
        />
      ) : (
        <div className="grid grid-cols-2 gap-3">
          {savedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
