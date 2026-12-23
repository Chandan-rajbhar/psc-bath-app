import { X, RotateCcw } from 'lucide-react';
import { categories } from '../data/categories';
import { brands } from '../data/brands';

export default function FilterDrawer({
  isOpen,
  onClose,
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
  sortBy,
  onSortChange,
  onReset,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#121826]/45 backdrop-blur-[2px]">
      <div className="w-full md:w-[396px] bg-[#F8F9FB] rounded-t-3xl md:rounded-b-[2rem] border-t border-[#E2E6EE] max-h-[82vh] flex flex-col animate-sheet-up shadow-2xl">
        {/* Handle + Header */}
        <div className="pt-2.5 pb-3 px-5 border-b border-[#E2E6EE]">
          <div className="w-10 h-1 rounded-full bg-[#CBD3E1] mx-auto mb-3" />
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-[#121826]">Filter & Sort</h2>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#222B5E] hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close filters"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#475063] hover:bg-[#EEF1F7]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Sort */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2.5">
              Sort By
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'featured', label: 'Featured First' },
                { id: 'name-asc', label: 'Name (A – Z)' },
                { id: 'name-desc', label: 'Name (Z – A)' },
                { id: 'brand-asc', label: 'Brand (A – Z)' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSortChange(opt.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-medium border text-left transition ${
                    sortBy === opt.id
                      ? 'bg-[#121826] text-white border-[#121826]'
                      : 'bg-white text-[#3B4354] border-[#E2E6EE]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2.5">
              Product Category
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  selectedCategory === 'All'
                    ? 'bg-[#121826] text-white border-[#121826]'
                    : 'bg-white text-[#3B4354] border-[#E2E6EE]'
                }`}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.name)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                    selectedCategory === cat.name
                      ? 'bg-[#121826] text-white border-[#121826]'
                      : 'bg-white text-[#3B4354] border-[#E2E6EE]'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Brands */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6D7688] mb-2.5">
              Partner Brand
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSelectBrand('All')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                  selectedBrand === 'All'
                    ? 'bg-[#222B5E] text-white border-[#222B5E]'
                    : 'bg-white text-[#3B4354] border-[#E2E6EE]'
                }`}
              >
                All Brands
              </button>
              {brands.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onSelectBrand(brand.name)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                    selectedBrand === brand.name
                      ? 'bg-[#222B5E] text-white border-[#222B5E]'
                      : 'bg-white text-[#3B4354] border-[#E2E6EE]'
                  }`}
                >
                  {brand.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Apply */}
        <div className="p-4 border-t border-[#E2E6EE] bg-white">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#121826] text-white text-sm font-semibold hover:bg-[#1E263B] transition"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
