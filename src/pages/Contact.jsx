import { useSearchParams } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import { aboutContent } from '../data/editorial';
import InquiryForm from '../components/InquiryForm';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const defaultType = searchParams.get('type') || 'Product Information';
  const defaultProduct = searchParams.get('product') || '';

  return (
    <div className="px-4 py-4 space-y-5">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#222B5E]">
          Concierge
        </p>
        <h1 className="font-serif text-2xl font-semibold text-[#121826]">
          Contact & Inquiry
        </h1>
        <p className="text-xs text-[#475063] mt-1 leading-relaxed">
          Speak directly with our architectural fixture specialists for quotes, lead
          times, and specification sheets.
        </p>
      </div>

      {/* Quick Direct Actions */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="tel:8009905539"
          className="bg-white rounded-2xl border border-[#E2E6EE] p-3.5 flex flex-col gap-1.5 hover:border-[#222B5E] transition"
        >
          <div className="w-8 h-8 rounded-lg bg-[#F1F3F8] text-[#222B5E] flex items-center justify-center">
            <Phone className="w-4 h-4" />
          </div>
          <span className="text-[10px] uppercase tracking-wider text-[#6D7688] font-semibold">
            Call Us
          </span>
          <span className="text-xs font-semibold text-[#121826]">{aboutContent.phone}</span>
        </a>

        <a
          href={`mailto:${aboutContent.email}`}
          className="bg-white rounded-2xl border border-[#E2E6EE] p-3.5 flex flex-col gap-1.5 hover:border-[#222B5E] transition"
        >
          <div className="w-8 h-8 rounded-lg bg-[#F1F3F8] text-[#222B5E] flex items-center justify-center">
            <Mail className="w-4 h-4" />
          </div>
          <span className="text-[10px] uppercase tracking-wider text-[#6D7688] font-semibold">
            Email Us
          </span>
          <span className="text-xs font-semibold text-[#121826] truncate">
            {aboutContent.email}
          </span>
        </a>
      </div>

      <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#EEF1F7] border border-[#D5DCE8] text-xs text-[#3B4354]">
        <MapPin className="w-4 h-4 text-[#222B5E] shrink-0" />
        <span>{aboutContent.headquarters}</span>
      </div>

      {/* Validated Inquiry Form */}
      <InquiryForm
        defaultInquiryType={defaultType}
        defaultProduct={defaultProduct}
        submitLabel="Send Inquiry"
      />
    </div>
  );
}
