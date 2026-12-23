import { useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, PackageSearch } from 'lucide-react';
import { products } from '../data/products';
import { categories } from '../data/categories';
import ProductCard from '../components/ProductCard';
import FilterDrawer from '../components/FilterDrawer';
import LoadingSkeleton from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || 'All';
  const selectedBrand = searchParams.get('brand') || 'All';

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [filterOpen, setFilterOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const filterScrollRef = useRef(null);
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0, moved: false });

  const handleFilterMouseDown = (e) => {
    const el = filterScrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handleFilterMouseMove = (e) => {
    const el = filterScrollRef.current;
    const state = dragStateRef.current;
    if (!state.isDown || !el) return;
    const x = e.pageX - el.offsetLeft;
    const walk = x - state.startX;
    if (Math.abs(walk) > 4) state.moved = true;
    el.scrollLeft = state.scrollLeft - walk;
  };

  const handleFilterMouseUpOrLeave = () => {
    dragStateRef.current.isDown = false;
  };

  const handleFilterWheel = (e) => {
    const el = filterScrollRef.current;
    if (!el || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    el.scrollLeft += e.deltaY;
  };

  const triggerBriefLoad = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 180);
  };

  const handleCategoryChange = (cat) => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
    triggerBriefLoad();
  };

  const handleBrandChange = (brand) => {
    const next = new URLSearchParams(searchParams);
    if (brand === 'All') next.delete('brand');
    else next.set('brand', brand);
    setSearchParams(next, { replace: true });
    triggerBriefLoad();
  };

  const resetFilters = () => {
    setQuery('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchBrand && matchQuery;
    });

    if (sortBy === 'name-asc') list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    else if (sortBy === 'name-desc') list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    else if (sortBy === 'brand-asc') list = [...list].sort((a, b) => a.brand.localeCompare(b.brand));
    else list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));

    return list;
  }, [query, selectedCategory, selectedBrand, sortBy]);

  const activeFiltersCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedBrand !== 'All' ? 1 : 0) +
    (sortBy !== 'featured' ? 1 : 0);

  return (
    <div className="py-4 space-y-4">
      {/* Title + Search + Filter Trigger */}
      <div className="px-4 space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
              Catalog
            </p>
            <h1 className="font-serif text-2xl font-semibold text-[#121826]">
              All Fixtures
            </h1>
          </div>
          <span className="text-xs text-[#6D7688]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E6EE] focus-within:border-[#222B5E]">
            <Search className="w-4 h-4 text-[#6D7688] shrink-0" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name or SKU..."
              className="w-full bg-transparent text-xs text-[#121826] placeholder:text-[#6D7688] focus:outline-none"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear">
                <X className="w-3.5 h-3.5 text-[#6D7688]" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setFilterOpen(true)}
            className="relative px-3.5 py-2.5 rounded-xl bg-white border border-[#E2E6EE] text-xs font-semibold text-[#121826] flex items-center gap-1.5 hover:border-[#222B5E] transition shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#222B5E]" />
            <span>Filter</span>
            {activeFiltersCount > 0 && (
              <span className="w-4 h-4 rounded-full bg-[#121826] text-white text-[10px] flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Horizontal Category Pills */}
      <div
        ref={filterScrollRef}
        onMouseDown={handleFilterMouseDown}
        onMouseMove={handleFilterMouseMove}
        onMouseUp={handleFilterMouseUpOrLeave}
        onMouseLeave={handleFilterMouseUpOrLeave}
        onWheel={handleFilterWheel}
        className="flex gap-2 overflow-x-auto no-scrollbar px-4 cursor-grab active:cursor-grabbing select-none"
      >
        <button
          type="button"
          onClick={() => {
            if (dragStateRef.current.moved) return;
            handleCategoryChange('All');
          }}
          className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition ${
            selectedCategory === 'All'
              ? 'bg-[#121826] text-white border-[#121826]'
              : 'bg-white text-[#475063] border-[#E2E6EE] hover:border-[#CBD3E1]'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => {
              if (dragStateRef.current.moved) return;
              handleCategoryChange(cat.name);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition ${
              selectedCategory === cat.name
                ? 'bg-[#121826] text-white border-[#121826]'
                : 'bg-white text-[#475063] border-[#E2E6EE] hover:border-[#CBD3E1]'
            }`}
          >
            {cat.shortName}
          </button>
        ))}
      </div>

      {/* Active Filter Chips */}
      {(selectedBrand !== 'All' || selectedCategory !== 'All') && (
        <div className="px-4 flex flex-wrap items-center gap-2">
          {selectedCategory !== 'All' && (
            <button
              type="button"
              onClick={() => handleCategoryChange('All')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#EEF1F7] text-[11px] font-medium text-[#121826]"
            >
              <span>{selectedCategory}</span>
              <X className="w-3 h-3" />
            </button>
          )}
          {selectedBrand !== 'All' && (
            <button
              type="button"
              onClick={() => handleBrandChange('All')}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#222B5E]/15 text-[11px] font-semibold text-[#182047]"
            >
              <span>Brand: {selectedBrand}</span>
              <X className="w-3 h-3" />
            </button>
          )}
        </div>
      )}

      {/* Product Grid */}
      <div className="px-4">
        {loading ? (
          <LoadingSkeleton count={6} />
        ) : filteredProducts.length === 0 ? (
          <EmptyState
            icon={PackageSearch}
            title="No Matching Fixtures"
            description="No products matched your current search or filter criteria. Reset filters to explore the full European collection."
            actionLabel="Reset All Filters"
            onAction={resetFilters}
          />
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>

      <FilterDrawer
        isOpen={filterOpen}
        onClose={() => setFilterOpen(false)}
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategoryChange}
        selectedBrand={selectedBrand}
        onSelectBrand={handleBrandChange}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onReset={resetFilters}
      />
    </div>
  );
}
