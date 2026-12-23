import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ArrowRight } from 'lucide-react';
import { aboutContent } from '../data/editorial';
import { brands } from '../data/brands';

export default function About() {
  return (
    <div className="px-4 py-4 space-y-6">
      {/* Hero Image */}
      <div className="relative rounded-3xl overflow-hidden aspect-[16/10] bg-[#EEF1F7] border border-[#E2E6EE]">
        <img
          src="https://pscbath.com/wp-content/uploads/2025/09/GLASGOWUNIT-e1758654310768.jpg"
          alt="PSCBATH European Luxury Fixtures"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121826]/80 via-transparent to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D4AF7A]">
            Established {aboutContent.founded}
          </p>
          <h1 className="font-serif text-2xl font-semibold text-white">
            European Craftsmanship for Modern Living
          </h1>
        </div>
      </div>

      {/* History */}
      <section className="bg-white rounded-2xl border border-[#E2E6EE] p-4 space-y-2.5">
        <h2 className="font-serif text-xl font-semibold text-[#121826]">Our Story</h2>
        <p className="text-xs text-[#475063] leading-relaxed">
          PSCBATH was founded in {aboutContent.founded} by {aboutContent.founder} with a
          clear mission: bringing the elegance, material innovation, and enduring quality
          of European bathroom fixtures to the US and Canadian markets.
        </p>
        <p className="text-xs text-[#475063] leading-relaxed">
          Drawing from years managing luxury residential marble and construction projects
          in New York, {aboutContent.founder} partnered with French wood-basin makers and
          later expanded to curate France, Italy, and Belgiumâ€™s finest architectural bath
          studios.
        </p>
      </section>

      {/* Philosophy Grid */}
      <section className="space-y-3">
        <h2 className="font-serif text-xl font-semibold text-[#121826]">
          Our Four Pillars
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {aboutContent.philosophy.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl border border-[#E2E6EE] p-3.5 space-y-1"
            >
              <h3 className="font-serif text-lg font-semibold text-[#222B5E]">
                {item.title}
              </h3>
              <p className="text-[11px] text-[#475063] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Partner Brands Strip */}
      <section className="bg-[#EEF1F7] rounded-2xl border border-[#D5DCE8] p-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-serif text-lg font-semibold text-[#121826]">
            Partner Brands
          </h2>
          <Link to="/brands" className="text-xs font-semibold text-[#222B5E]">
            Explore All
          </Link>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {brands.map((b) => (
            <Link
              key={b.id}
              to={`/products?brand=${encodeURIComponent(b.name)}`}
              className="px-3 py-1 rounded-full bg-white border border-[#E2E6EE] text-[11px] font-semibold tracking-wider text-[#121826]"
            >
              {b.name}
            </Link>
          ))}
        </div>
      </section>

      {/* Contact Card */}
      <section className="bg-white rounded-2xl border border-[#E2E6EE] p-4 space-y-3">
        <h2 className="font-serif text-xl font-semibold text-[#121826]">
          Headquarters & Concierge
        </h2>
        <div className="space-y-2 text-xs text-[#3B4354]">
          <p className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-[#222B5E] shrink-0" />
            <span>{aboutContent.headquarters}</span>
          </p>
          <a
            href={`tel:${aboutContent.phone.replace(/\D/g, '')}`}
            className="flex items-center gap-2.5 hover:text-[#222B5E]"
          >
            <Phone className="w-4 h-4 text-[#222B5E] shrink-0" />
            <span>{aboutContent.phone}</span>
          </a>
          <a
            href={`mailto:${aboutContent.email}`}
            className="flex items-center gap-2.5 hover:text-[#222B5E]"
          >
            <Mail className="w-4 h-4 text-[#222B5E] shrink-0" />
            <span>{aboutContent.email}</span>
          </a>
        </div>
        <Link
          to="/contact"
          className="w-full py-2.5 rounded-xl bg-[#121826] text-white text-xs font-semibold flex items-center justify-center gap-2 mt-2"
        >
          <span>Send an Inquiry</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </section>
    </div>
  );
}
