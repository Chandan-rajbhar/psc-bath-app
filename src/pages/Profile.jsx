import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  LogOut,
  User,
  ChevronRight,
  Bell,
  Phone,
  Info,
  Newspaper,
  Store,
  BookOpen,
  Settings,
  Pencil,
  LogIn,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';

export default function Profile() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const { wishlistCount } = useWishlist();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const displayName = isAuthenticated ? user.name : '';
  const displayEmail = isAuthenticated ? user.email : '';
  const displayPhone = isAuthenticated ? user.phone : '';
  const initials = (displayName || '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <div className="px-4 py-4 space-y-4">
      {/* Top Profile Summary Card */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] p-4 flex items-center gap-3.5 shadow-[0_2px_10px_rgba(18,24,38,0.03)]">
        <div className="w-14 h-14 rounded-full bg-[#EEF1F7] border border-[#D5DCE8] text-[#222B5E] overflow-hidden font-serif text-lg font-semibold flex items-center justify-center shrink-0">
          {isAuthenticated && user?.avatar ? (
            <img
              src={user.avatar}
              alt={displayName}
              className="w-full h-full object-cover object-top"
            />
          ) : isAuthenticated ? (
            <span>{initials || 'U'}</span>
          ) : (
            <User className="w-6 h-6 text-[#222B5E]" strokeWidth={1.75} />
          )}
        </div>

        <div className="min-w-0 flex-1">
          {isAuthenticated ? (
            <>
              <h1 className="text-base font-semibold text-[#121826] truncate">
                {displayName}
              </h1>
              {displayEmail && (
                <p className="text-[11px] text-[#6D7688] truncate">{displayEmail}</p>
              )}
              {displayPhone && (
                <p className="text-[11px] text-[#6D7688] truncate">{displayPhone}</p>
              )}
            </>
          ) : (
            <>
              <p className="text-sm font-semibold text-[#121826]">Welcome to PSCBATH</p>
              <p className="text-[11px] text-[#6D7688]">Sign in to manage your profile</p>
            </>
          )}
        </div>

        {isAuthenticated ? (
          <Link
            to="/edit-profile"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EEF1F7] text-[#121826] text-xs font-semibold hover:bg-[#E2E6EE] active:scale-95 transition shrink-0"
          >
            <Pencil className="w-3 h-3 text-[#222B5E]" />
            <span>Edit</span>
          </Link>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#222B5E] text-white text-xs font-semibold hover:bg-[#182047] active:scale-95 transition shrink-0"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Log In</span>
          </Link>
        )}
      </div>

      {/* Account Menu List */}
      <div className="bg-white rounded-2xl border border-[#E2E6EE] divide-y divide-[#EAEDF4] overflow-hidden shadow-[0_2px_10px_rgba(18,24,38,0.03)]">
        <Link
          to="/wishlist"
          className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition"
        >
          <div className="flex items-center gap-3">
            <Heart className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
            <span className="text-[13px] font-medium text-[#121826]">My Wishlist</span>
          </div>
          <div className="flex items-center gap-2">
            {wishlistCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-[#EEF1F7] text-[10px] font-semibold text-[#222B5E]">
                {wishlistCount}
              </span>
            )}
            <ChevronRight className="w-4 h-4 text-[#6D7688]" />
          </div>
        </Link>

        <Link
          to="/resources"
          className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition"
        >
          <div className="flex items-center gap-3">
            <BookOpen className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
            <span className="text-[13px] font-medium text-[#121826]">Catalogs & Pricelists</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#6D7688]" />
        </Link>

        {isAuthenticated && (
          <Link
            to="/edit-profile"
            className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition"
          >
            <div className="flex items-center gap-3">
              <User className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
              <span className="text-[13px] font-medium text-[#121826]">Profile Information</span>
            </div>
            <ChevronRight className="w-4 h-4 text-[#6D7688]" />
          </Link>
        )}

        {isAuthenticated && (
          <div>
            <button
              type="button"
              onClick={() => setSettingsOpen((prev) => !prev)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition text-left"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
                <span className="text-[13px] font-medium text-[#121826]">Account Settings</span>
              </div>
              <ChevronRight
                className={`w-4 h-4 text-[#6D7688] transition-transform ${
                  settingsOpen ? 'rotate-90' : ''
                }`}
              />
            </button>

            {settingsOpen && (
              <div className="px-4 py-3 bg-[#F8F9FB] border-t border-[#EAEDF4] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Bell className="w-4 h-4 text-[#222B5E]" />
                  <div>
                    <p className="text-xs font-semibold text-[#121826]">Catalog Updates</p>
                    <p className="text-[10.5px] text-[#6D7688]">2026 brochures & new arrivals</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateProfile({ notifications: !user.notifications })}
                  aria-label="Toggle catalog updates"
                  className={`w-10 h-5.5 rounded-full transition-colors p-0.5 ${
                    user.notifications ? 'bg-[#222B5E]' : 'bg-[#CBD3E1]'
                  }`}
                >
                  <div
                    className={`w-4.5 h-4.5 rounded-full bg-white transition-transform ${
                      user.notifications ? 'translate-x-4.5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            )}
          </div>
        )}

        <Link
          to="/resellers"
          className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition"
        >
          <div className="flex items-center gap-3">
            <Store className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
            <span className="text-[13px] font-medium text-[#121826]">Showrooms & Resellers</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#6D7688]" />
        </Link>

        <Link
          to="/blog"
          className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition"
        >
          <div className="flex items-center gap-3">
            <Newspaper className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
            <span className="text-[13px] font-medium text-[#121826]">Design Journal & Press</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#6D7688]" />
        </Link>

        <Link
          to="/contact"
          className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition"
        >
          <div className="flex items-center gap-3">
            <Phone className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
            <span className="text-[13px] font-medium text-[#121826]">Contact Us</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#6D7688]" />
        </Link>

        <Link
          to="/about"
          className="flex items-center justify-between px-4 py-3 hover:bg-[#F8F9FB] transition"
        >
          <div className="flex items-center gap-3">
            <Info className="w-[18px] h-[18px] text-[#222B5E]" strokeWidth={1.75} />
            <span className="text-[13px] font-medium text-[#121826]">About PSCBATH</span>
          </div>
          <ChevronRight className="w-4 h-4 text-[#6D7688]" />
        </Link>
      </div>

      {/* Centered Log Out Button */}
      {isAuthenticated && (
        <button
          type="button"
          onClick={logout}
          className="w-full py-3 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-xs font-semibold flex items-center justify-center gap-2 hover:bg-red-100/70 active:scale-[0.99] transition"
        >
          <LogOut className="w-4 h-4" strokeWidth={1.85} />
          <span>Log Out</span>
        </button>
      )}
    </div>
  );
}
