import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [forgotMode, setForgotMode] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (forgotMode) {
      setResetSent(true);
      setError('');
      return;
    }
    if (password.length < 4) {
      setError('Please enter your password (minimum 4 characters).');
      return;
    }
    login({ email: email.trim() });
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
        <h1 className="font-serif text-xl text-[#475063]">
          {forgotMode ? 'Reset Password' : 'Welcome Back'}
        </h1>
        <p className="text-xs text-[#6D7688]">
          {forgotMode
            ? 'Enter your email to receive reset instructions.'
            : 'Sign in to access your saved fixtures and trade profile.'}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="bg-white rounded-2xl border border-[#E2E6EE] p-5 space-y-4"
      >
        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {resetSent && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Password reset instructions sent to {email}.</span>
          </div>
        )}

        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063] mb-1">
            Email Address
          </label>
          <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] focus-within:border-[#222B5E]">
            <Mail className="w-4 h-4 text-[#6D7688]" />
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError('');
              }}
              placeholder="designer@studio.com"
              className="w-full bg-transparent text-sm text-[#121826] focus:outline-none"
            />
          </div>
        </div>

        {!forgotMode && (
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#475063]">
                Password
              </label>
              <button
                type="button"
                onClick={() => {
                  setForgotMode(true);
                  setError('');
                }}
                className="text-[11px] font-medium text-[#222B5E] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F8F9FB] border border-[#E2E6EE] focus-within:border-[#222B5E]">
              <Lock className="w-4 h-4 text-[#6D7688]" />
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError('');
                }}
                placeholder="••••••••"
                className="w-full bg-transparent text-sm text-[#121826] focus:outline-none"
              />
            </div>
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-[#121826] text-white text-sm font-semibold hover:bg-[#1E263B] transition"
        >
          {forgotMode ? 'Send Reset Link' : 'Sign In'}
        </button>

        {forgotMode && (
          <button
            type="button"
            onClick={() => {
              setForgotMode(false);
              setResetSent(false);
            }}
            className="w-full text-xs font-medium text-[#475063] hover:text-[#121826]"
          >
            Back to Sign In
          </button>
        )}
      </form>

      <p className="text-center text-xs text-[#475063]">
        New to PSCBATH?{' '}
        <Link to="/signup" className="font-semibold text-[#222B5E] hover:underline">
          Create an Account
        </Link>
      </p>
    </div>
  );
}
