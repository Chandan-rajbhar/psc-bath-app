import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { brands } from '../data/brands';
import CategoryCard from '../components/CategoryCard';
import ProductCard from '../components/ProductCard';

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);
  const featuredBrands = brands.filter((b) => b.featured);

  return (
    <div className="space-y-6 pb-4">
      {/* A. Hero Section */}
      <section className="px-4 pt-2.5">
        <div className="group relative rounded-2xl overflow-hidden bg-[#121826] h-[188px] shadow-[0_10px_28px_rgba(18,24,38,0.12)] ring-1 ring-black/5">
          <img
            src="https://pscbath.com/wp-content/uploads/2025/01/290337-Idea.Sense-BS13-V01-e1721921038176-edited.jpg"
            alt="PSCBATH Premium European Bathroom Fixtures"
            className="w-full h-full object-cover object-center opacity-90 transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121826]/90 via-[#121826]/35 to-transparent" />

          <div className="absolute inset-x-0 bottom-0 p-3.5 space-y-2.5">
            <div className="space-y-0.5">
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#D4AF7A]">
                Curated European Design
              </p>
              <h1 className="font-serif text-[20px] font-semibold text-white leading-[1.15] tracking-tight">
                Premium European Bathroom Fixtures
              </h1>
            </div>

            <div className="flex items-center gap-2">
              <Link
                to="/products"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#121826] text-[11px] font-semibold tracking-wide hover:bg-[#F8F9FB] transition active:scale-95 shadow-xs"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-3 h-3 text-[#222B5E]" />
              </Link>
              <Link
                to="/brands"
                className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white/15 backdrop-blur-md text-white text-[11px] font-medium border border-white/25 hover:bg-white/25 transition active:scale-95"
              >
                Our Brands
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* B. Featured Categories (All 10) */}
      <section className="space-y-3.5">
        <div className="px-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
              Collections
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#121826]">
              Featured Categories
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-semibold text-[#475063] hover:text-[#121826] inline-flex items-center gap-0.5"
          >
            View All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
          {categories.map((cat) => (
            <div key={cat.id} className="w-[164px] shrink-0">
              <CategoryCard category={cat} />
            </div>
          ))}
        </div>
      </section>

      {/* C. Featured Products */}
      <section className="px-4 space-y-3.5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
              Signature Pieces
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#121826]">
              Featured Products
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-semibold text-[#475063] hover:text-[#121826] inline-flex items-center gap-0.5"
          >
            Shop All <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} compact />
          ))}
        </div>
      </section>

      {/* D. Featured Brands */}
      <section className="space-y-2.5">
        <div className="px-4 flex items-end justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
              European Partners
            </p>
            <h2 className="font-serif text-xl font-semibold text-[#121826]">
              Featured Brands
            </h2>
          </div>
          <Link
            to="/brands"
            className="text-xs font-semibold text-[#475063] hover:text-[#121826] inline-flex items-center gap-0.5"
          >
            All Brands <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2 px-4">
          {featuredBrands.map((brand) => (
            <Link
              key={brand.id}
              to={`/products?brand=${encodeURIComponent(brand.name)}`}
              className="group relative rounded-xl overflow-hidden border border-[#E2E6EE] bg-white p-2.5 flex flex-col justify-between min-h-[76px] shadow-[0_2px_10px_rgba(18,24,38,0.04)] hover:border-[#222B5E] hover:shadow-[0_6px_16px_rgba(18,24,38,0.08)] transition-all"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[9px] font-medium uppercase tracking-wider text-[#6D7688] truncate">
                  {brand.origin}
                </span>
                <ChevronRight className="w-3 h-3 text-[#222B5E] shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </div>
              <div className="mt-1">
                <h3 className="font-serif text-[15px] font-semibold tracking-[0.12em] text-[#121826] group-hover:text-[#222B5E] transition-colors leading-tight">
                  {brand.name}
                </h3>
                <p className="text-[10.5px] text-[#475063] line-clamp-1 mt-0.5">
                  {brand.specialty}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* E. About PSCBATH */}
      <section className="px-4">
        <div className="rounded-2xl bg-gradient-to-br from-[#121826] via-[#1B2347] to-[#222B5E] p-4 space-y-2.5 shadow-[0_10px_24px_rgba(18,24,38,0.14)] ring-1 ring-white/10">
          <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#D4AF7A]">
            Our Heritage
          </p>
          <h2 className="font-serif text-xl font-semibold text-white leading-snug">
            Quality. Design. Price. Function.
          </h2>
          <p className="text-[11px] text-white/80 leading-relaxed">
            Founded in 1996 by Stephan Pousse, PSCBATH bridges visionary European
            craftsmanship with North American architecture—introducing wooden bathtubs,
            Olycal® stone radiators, and UL-approved LED showers.
          </p>
          <div className="pt-0.5">
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white text-[#121826] text-[11px] font-semibold hover:bg-[#F8F9FB] transition active:scale-95"
            >
              <span>Explore More</span>
              <ArrowRight className="w-3 h-3 text-[#222B5E]" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
