import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Lock, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');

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
    if (form.password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }
    register({
      name: form.name.trim(),
      email: form.email.trim(),
    });
    navigate('/profile');
  };

  return (
    <div className="px-4 py-6 space-y-6">
      <div className="text-center space-y-2">
        <img
          src="/logos/pscbath-logo.jpg"
          alt="PSCBATH"
          className="h-14 w-auto mx-auto object-contain rounded-md"
        />
        <h1 className="font-serif text-xl text-[#475063]">Create Your Account</h1>
        <p className="text-xs text-[#6D7688]">
          Save luxury fixtures, download trade pricelists, and manage inquiries.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl border border-[#E2E6EE] p-5 space-y-3.5"
      >
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
            Full Name *
          </label>
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE]">
            <User className="w-4 h-4 text-[#6D7688]" />
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Elena Vance"
              className="w-full bg-transparent text-sm text-[#121826] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
            Email Address *
          </label>
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE]">
            <Mail className="w-4 h-4 text-[#6D7688]" />
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="elena@studio.com"
              className="w-full bg-transparent text-sm text-[#121826] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
            Password *
          </label>
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE]">
            <Lock className="w-4 h-4 text-[#6D7688]" />
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              className="w-full bg-transparent text-sm text-[#121826] focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#121826] text-white text-sm font-semibold hover:bg-[#1E263B] transition"
        >
          Create Account
        </button>
      </form>

      <p className="text-center text-xs text-[#475063]">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-[#222B5E] hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
