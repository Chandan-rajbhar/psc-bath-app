import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Camera, Mail, Phone, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function EditProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    name: user?.name || 'Guest User',
    email: user?.email || '',
    phone: user?.phone || '',
    company: user?.company || '',
    avatar: user?.avatar || '',
  });

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setForm((prev) => ({ ...prev, avatar: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name.trim() || 'Guest User',
      email: form.email.trim(),
      phone: form.phone.trim(),
      company: form.company.trim(),
      avatar: form.avatar,
    });
    navigate('/profile');
  };

  const initials = (form.name || 'GU')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <div className="px-4 py-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-[#E2E6EE] p-5 shadow-[0_2px_12px_rgba(18,24,38,0.04)] space-y-5"
      >
        {/* Avatar Upload */}
        <div className="flex flex-col items-center space-y-2.5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-[#EEF1F7] border-2 border-[#222B5E]/20 overflow-hidden flex items-center justify-center text-[#222B5E] font-serif text-2xl font-semibold">
              {form.avatar ? (
                <img
                  src={form.avatar}
                  alt={form.name}
                  className="w-full h-full object-cover object-top"
                />
              ) : (
                <span>{initials || 'GU'}</span>
              )}
            </div>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              aria-label="Upload profile picture"
              className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-[#222B5E] text-white border-2 border-white flex items-center justify-center shadow-sm hover:bg-[#182047] active:scale-95 transition"
            >
              <Camera className="w-3.5 h-3.5" />
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-xs font-semibold text-[#222B5E] hover:text-[#182047] transition"
          >
            Upload Photo
          </button>
        </div>

        {/* Form Fields */}
        <div className="space-y-3.5">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
              Full Name
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] focus-within:border-[#222B5E] focus-within:bg-white transition">
              <User className="w-4 h-4 text-[#6D7688] shrink-0" />
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Guest User"
                className="w-full bg-transparent text-xs text-[#121826] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
              Email Address
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] focus-within:border-[#222B5E] focus-within:bg-white transition">
              <Mail className="w-4 h-4 text-[#6D7688] shrink-0" />
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="guest@pscbath.com"
                className="w-full bg-transparent text-xs text-[#121826] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
              Phone Number
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] focus-within:border-[#222B5E] focus-within:bg-white transition">
              <Phone className="w-4 h-4 text-[#6D7688] shrink-0" />
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="(800) 990-5539"
                className="w-full bg-transparent text-xs text-[#121826] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
              Company / Studio
            </label>
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] focus-within:border-[#222B5E] focus-within:bg-white transition">
              <Building2 className="w-4 h-4 text-[#6D7688] shrink-0" />
              <input
                type="text"
                value={form.company}
                onChange={(e) => setForm({ ...form, company: e.target.value })}
                placeholder="Studio Architecture"
                className="w-full bg-transparent text-xs text-[#121826] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="py-2.5 rounded-xl bg-[#EEF1F7] text-[#121826] text-xs font-semibold hover:bg-[#E2E6EE] active:scale-[0.99] transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="py-2.5 rounded-xl bg-[#222B5E] text-white text-xs font-semibold hover:bg-[#182047] active:scale-[0.99] transition shadow-xs"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
