import { useState } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { products } from '../data/products';
import { Select } from './ui/select';

export default function InquiryForm({
  defaultInquiryType = 'Product Information',
  defaultProduct = '',
  submitLabel = 'Submit Inquiry',
}) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: defaultInquiryType,
    product: defaultProduct,
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.phone.trim() && form.phone.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid phone number.');
      return;
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      setError('Please provide a brief message (at least 10 characters).');
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-6 text-center space-y-3">
        <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-[#121826]">
          Inquiry Received
        </h3>
        <p className="text-xs text-[#475063] leading-relaxed">
          Thank you, <span className="font-semibold">{form.name}</span>. Our PSCBATH
          architectural concierge will respond to <span className="font-medium">{form.email}</span>{' '}
          within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setForm({
              name: '',
              email: '',
              phone: '',
              inquiryType: defaultInquiryType,
              product: defaultProduct,
              message: '',
            });
          }}
          className="px-4 py-2 rounded-xl bg-[#EEF1F7] text-xs font-semibold text-[#121826]"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white rounded-2xl border border-[#E2E6EE] p-4 space-y-3.5"
    >
      {error && (
        <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
          Full Name *
        </label>
        <input
          type="text"
          value={form.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="Elena Vance"
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] text-sm text-[#121826] focus:outline-none focus:border-[#222B5E]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
            Email *
          </label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="name@studio.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] text-sm text-[#121826] focus:outline-none focus:border-[#222B5E]"
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="(800) 990-5539"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] text-sm text-[#121826] focus:outline-none focus:border-[#222B5E]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
          Inquiry Type
        </label>
        <Select
          aria-label="Inquiry Type"
          value={form.inquiryType}
          onValueChange={(val) => handleChange('inquiryType', val)}
          options={[
            { value: 'Product Information', label: 'Product Information' },
            { value: 'Request a Quote', label: 'Request a Quote' },
            { value: 'Technical Spec Sheet', label: 'Technical Spec Sheet' },
            { value: 'Reseller / Dealer Inquiry', label: 'Reseller / Dealer Inquiry' },
            { value: 'Architect & Trade Program', label: 'Architect & Trade Program' },
          ]}
        />
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
          Product Reference (Optional)
        </label>
        <Select
          aria-label="Product Reference"
          value={form.product}
          onValueChange={(val) => handleChange('product', val)}
          options={[
            { value: '', label: 'General Inquiry (No specific product)' },
            ...products.slice(0, 30).map((p) => ({
              value: `${p.name} (${p.sku})`,
              label: `${p.brand} — ${p.name} (${p.sku})`,
            })),
          ]}
        />
      </div>

      <div>
        <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
          Message *
        </label>
        <textarea
          rows={3}
          value={form.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Share your project timeline, finish preferences, or technical questions..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] text-sm text-[#121826] focus:outline-none focus:border-[#222B5E] resize-none"
        />
      </div>

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-[#121826] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1E263B] active:scale-[0.99] transition"
      >
        <Send className="w-4 h-4" />
        <span>{submitLabel}</span>
      </button>
    </form>
  );
}
