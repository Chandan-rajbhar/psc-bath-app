import { MapPin, Phone, Store } from 'lucide-react';
import { resellers } from '../data/editorial';
import InquiryForm from '../components/InquiryForm';

export default function Resellers() {
  return (
    <div className="px-4 py-4 space-y-6">
      <div className="space-y-1.5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
          Where To Buy
        </p>
        <h1 className="font-serif text-2xl font-semibold text-[#121826]">
          Authorized Resellers
        </h1>
        <p className="text-xs text-[#475063] leading-relaxed">
          PSCBATH partners with premier decorative plumbing showrooms across the US
          and Canada.
        </p>
      </div>

      {/* Reseller Directory */}
      <div className="space-y-3">
        {resellers.map((dealer) => (
          <article
            key={dealer.id}
            className="bg-white rounded-2xl border border-[#E2E6EE] p-4 space-y-2"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#F1F3F8] text-[#222B5E] flex items-center justify-center">
                  <Store className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-[#121826]">{dealer.name}</h2>
                  <p className="text-[11px] text-[#222B5E] font-medium">{dealer.city}</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#EEF1F7] text-[10px] font-medium text-[#475063]">
                {dealer.region}
              </span>
            </div>

            <div className="text-xs text-[#475063] space-y-1 pt-1">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#6D7688] shrink-0 mt-0.5" />
                <span>{dealer.address}</span>
              </p>
              <a
                href={`tel:${dealer.phone.replace(/\D/g, '')}`}
                className="flex items-center gap-2 text-[#121826] font-medium hover:text-[#222B5E]"
              >
                <Phone className="w-3.5 h-3.5 text-[#6D7688] shrink-0" />
                <span>{dealer.phone}</span>
              </a>
            </div>
          </article>
        ))}
      </div>

      {/* Become a Reseller Inquiry */}
      <section className="space-y-3">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#121826]">
            Become a Dealer / Trade Partner
          </h2>
          <p className="text-xs text-[#475063] mt-0.5">
            Interested in carrying Cinier, Ideavit, Ritmonio, or Horganica in your showroom?
          </p>
        </div>
        <InquiryForm
          defaultInquiryType="Reseller / Dealer Inquiry"
          submitLabel="Submit Reseller Inquiry"
        />
      </section>
    </div>
  );
}
