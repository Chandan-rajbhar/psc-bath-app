import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { brands } from '../data/brands';
import BrandCard from '../components/BrandCard';

const ORIGIN_FILTERS = ['All', 'Featured', 'France', 'Italy', 'Belgium', 'Europe'];

export default function Brands() {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('All');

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

  const filteredBrands = useMemo(() => {
    if (selectedFilter === 'All') return brands;
    if (selectedFilter === 'Featured') return brands.filter((b) => b.featured);
    return brands.filter((b) =>
      b.origin.toLowerCase().includes(selectedFilter.toLowerCase())
    );
  }, [selectedFilter]);

  const handleSelectBrand = (brandName) => {
    navigate(`/products?brand=${encodeURIComponent(brandName)}`);
  };

  return (
    <div className="py-4 space-y-4">
      <div className="px-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
          European Craftsmanship
        </p>
        <h1 className="font-serif text-2xl font-semibold text-[#121826]">
          Partner Brands
        </h1>
        <p className="text-xs text-[#475063] mt-1 leading-relaxed">
          PSCBATH exclusively curates premier French, Italian, and Belgian bathware
          manufacturers for North American residences and hospitality projects.
        </p>
      </div>

      {/* Horizontal Filter Pills with Cursor Scrolling */}
      <div
        ref={filterScrollRef}
        onMouseDown={handleFilterMouseDown}
        onMouseMove={handleFilterMouseMove}
        onMouseUp={handleFilterMouseUpOrLeave}
        onMouseLeave={handleFilterMouseUpOrLeave}
        onWheel={handleFilterWheel}
        className="flex gap-2 overflow-x-auto no-scrollbar px-4 cursor-grab active:cursor-grabbing select-none"
      >
        {ORIGIN_FILTERS.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => {
              if (dragStateRef.current.moved) return;
              setSelectedFilter(filter);
            }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition ${
              selectedFilter === filter
                ? 'bg-[#121826] text-white border-[#121826]'
                : 'bg-white text-[#475063] border-[#E2E6EE] hover:border-[#CBD3E1]'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="px-4 space-y-3">
        {filteredBrands.map((brand) => (
          <BrandCard key={brand.id} brand={brand} onSelect={handleSelectBrand} />
        ))}
      </div>
    </div>
  );
}
