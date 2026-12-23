import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, MessageSquare, FileCheck, Check } from 'lucide-react';
import { products } from '../data/products';
import { useWishlist } from '../context/WishlistContext';
import ProductGallery from '../components/ProductGallery';
import EmptyState from '../components/EmptyState';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const product = useMemo(() => products.find((p) => p.id === id), [id]);
  const [selectedFinish, setSelectedFinish] = useState(0);

  if (!product) {
    return (
      <div className="p-4">
        <EmptyState
          title="Product Not Found"
          description="This fixture may have been archived or moved."
          actionLabel="Browse All Fixtures"
          actionTo="/products"
        />
      </div>
    );
  }

  const saved = isWishlisted(product.id);

  const goToInquiry = (type) => {
    navigate(
      `/contact?type=${encodeURIComponent(type)}&product=${encodeURIComponent(
        `${product.name} (${product.sku})`
      )}`
    );
  };

  return (
    <div className="px-4 py-4 space-y-6">
      {/* Image Gallery */}
      <ProductGallery images={product.gallery} alt={product.name} />

      {/* Header Info */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <Link
            to={`/products?brand=${encodeURIComponent(product.brand)}`}
            className="px-2.5 py-1 rounded-full bg-[#EEF1F7] text-[10px] font-semibold uppercase tracking-[0.14em] text-[#182047]"
          >
            {product.brand}
          </Link>
          <span className="text-[11px] font-medium text-[#6D7688]">
            REF: {product.sku}
          </span>
        </div>

        <h1 className="font-serif text-2xl font-semibold text-[#121826] leading-snug">
          {product.name}
        </h1>

        <p className="text-xs text-[#475063] leading-relaxed">{product.description}</p>
      </div>

      {/* Finishes & Materials */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-4 space-y-4">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2">
            Available Finishes
          </p>
          <div className="flex flex-wrap gap-2">
            {product.finishes.map((finish, idx) => (
              <button
                key={finish}
                type="button"
                onClick={() => setSelectedFinish(idx)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  selectedFinish === idx
                    ? 'bg-[#121826] text-white border-[#121826]'
                    : 'bg-[#F8F9FB] text-[#3B4354] border-[#E2E6EE]'
                }`}
              >
                {selectedFinish === idx && <Check className="w-3 h-3" />}
                <span>{finish}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="pt-3 border-t border-[#EAEDF4]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2">
            Materials
          </p>
          <div className="flex flex-wrap gap-1.5">
            {product.materials.map((mat) => (
              <span
                key={mat}
                className="px-2.5 py-1 rounded-lg bg-[#F1F3F8] text-xs font-medium text-[#3B4354]"
              >
                {mat}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] overflow-hidden">
        <div className="px-4 py-3 border-b border-[#E2E6EE] bg-[#F8F9FB]">
          <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#121826]">
            Technical Specifications
          </h2>
        </div>
        <dl className="divide-y divide-[#EAEDF4]">
          {product.specs.map((spec) => (
            <div key={spec.label} className="px-4 py-2.5 flex items-center justify-between gap-4">
              <dt className="text-xs text-[#6D7688]">{spec.label}</dt>
              <dd className="text-xs font-semibold text-[#121826] text-right">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Action Buttons */}
      <div className="space-y-2.5">
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            className={`py-3 px-3 rounded-xl text-xs font-semibold border flex items-center justify-center gap-1.5 transition ${
              saved
                ? 'bg-[#222B5E] text-white border-[#222B5E]'
                : 'bg-white text-[#121826] border-[#E2E6EE] hover:border-[#222B5E]'
            }`}
          >
            <Heart className="w-4 h-4" fill={saved ? 'currentColor' : 'none'} />
            <span>{saved ? 'Saved to Wishlist' : 'Add to Wishlist'}</span>
          </button>

          <button
            type="button"
            onClick={() => goToInquiry('Product Information')}
            className="py-3 px-3 rounded-xl bg-white border border-[#E2E6EE] text-xs font-semibold text-[#121826] flex items-center justify-center gap-1.5 hover:border-[#222B5E] transition"
          >
            <MessageSquare className="w-4 h-4 text-[#222B5E]" />
            <span>Product Info</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => goToInquiry('Request a Quote')}
          className="w-full py-3.5 px-4 rounded-xl bg-[#121826] text-white text-xs font-semibold tracking-wide flex items-center justify-center gap-2 hover:bg-[#1E263B] transition"
        >
          <FileCheck className="w-4 h-4 text-[#D4AF7A]" />
          <span>Request a Quote / Trade Inquiry</span>
        </button>
      </div>
    </div>
  );
}
