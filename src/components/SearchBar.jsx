import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowUpRight, Tag, Award } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { brands } from '../data/brands';

export default function SearchBar({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { products: [], categories: [], brands: [] };

    return {
      products: products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.sku.toLowerCase().includes(q) ||
            p.brand.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        )
        .slice(0, 8),
      categories: categories.filter((c) => c.name.toLowerCase().includes(q)).slice(0, 4),
      brands: brands.filter((b) => b.name.toLowerCase().includes(q)).slice(0, 4),
    };
  }, [query]);

  if (!isOpen) return null;

  const hasQuery = query.trim().length > 0;
  const totalResults =
    results.products.length + results.categories.length + results.brands.length;

  const goTo = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <div className="absolute inset-0 z-50 flex justify-center bg-[#121826]/45 backdrop-blur-xs">
      <div className="w-full h-full bg-[#F8F9FB] flex flex-col animate-page-in shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-[#E2E6EE] bg-white">
          <Search className="w-4 h-4 text-[#222B5E] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search fixtures, SKUs, brands, categories..."
            className="flex-1 bg-transparent text-sm text-[#121826] placeholder:text-[#6D7688] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1 text-[#6D7688] hover:text-[#121826]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-[#475063] pl-2 border-l border-[#E2E6EE]"
          >
            Cancel
          </button>
        </div>

        {/* Search Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {!hasQuery ? (
            <>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2.5">
                  Popular Searches
                </p>
                <div className="flex flex-wrap gap-2">
                  {['ORBEO', 'ARCHTEC', 'GOLD', 'HAPTIC', 'TAORMINA', 'TERAZZO', 'OUTDOOR'].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="px-3 py-1.5 rounded-full bg-white border border-[#E2E6EE] text-xs font-medium text-[#3B4354] hover:border-[#222B5E] transition"
                      >
                        {term}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2.5">
                  Browse by Brand
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {brands.slice(0, 6).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => goTo(`/products?brand=${encodeURIComponent(b.name)}`)}
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-white border border-[#E2E6EE] text-left hover:border-[#222B5E] transition"
                    >
                      <span className="text-xs font-semibold text-[#121826]">{b.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#222B5E]" />
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : totalResults === 0 ? (
            <div className="text-center py-12">
              <p className="font-serif text-xl text-[#121826]">No matches found</p>
              <p className="text-xs text-[#6D7688] mt-1">
                Try searching by brand (Cinier, Ritmonio), category, or SKU reference.
              </p>
            </div>
          ) : (
            <>
              {results.categories.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2">
                    Categories
                  </p>
                  <div className="space-y-1.5">
                    {results.categories.map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => goTo(`/products?category=${encodeURIComponent(cat.name)}`)}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white border border-[#E2E6EE] text-left"
                      >
                        <span className="flex items-center gap-2 text-xs font-semibold text-[#121826]">
                          <Tag className="w-3.5 h-3.5 text-[#222B5E]" />
                          {cat.name}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6D7688]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.brands.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2">
                    Brands
                  </p>
                  <div className="space-y-1.5">
                    {results.brands.map((brand) => (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() => goTo(`/products?brand=${encodeURIComponent(brand.name)}`)}
                        className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white border border-[#E2E6EE] text-left"
                      >
                        <span className="flex items-center gap-2 text-xs font-semibold text-[#121826]">
                          <Award className="w-3.5 h-3.5 text-[#222B5E]" />
                          {brand.name}
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#6D7688]" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.products.length > 0 && (
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2">
                    Products ({results.products.length})
                  </p>
                  <div className="space-y-2">
                    {results.products.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => goTo(`/products/${product.id}`)}
                        className="w-full flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#E2E6EE] text-left hover:border-[#222B5E] transition"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-14 h-14 rounded-lg object-cover bg-[#F1F3F8] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#222B5E]">
                            {product.brand} • {product.sku}
                          </p>
                          <p className="text-xs font-semibold text-[#121826] truncate mt-0.5">
                            {product.name}
                          </p>
                          <p className="text-[11px] text-[#6D7688] truncate">{product.category}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#6D7688] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
