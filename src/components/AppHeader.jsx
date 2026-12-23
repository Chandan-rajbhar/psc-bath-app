import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Search, User } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';

export default function AppHeader({ onOpenSearch }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { wishlistCount } = useWishlist();
  const { user } = useAuth();

  const isSubPage =
    location.pathname.startsWith('/products/') ||
    location.pathname.startsWith('/blog/') ||
    ['/about', '/blog', '/press', '/resellers', '/contact', '/wishlist', '/login', '/signup', '/edit-profile'].includes(
      location.pathname
    );

  const getTitle = () => {
    if (location.pathname.startsWith('/products/')) return 'Product Details';
    if (location.pathname.startsWith('/blog/')) return 'Editorial';
    if (location.pathname === '/about') return 'About PSCBATH';
    if (location.pathname === '/blog') return 'Journal & Inspiration';
    if (location.pathname === '/press') return 'Press Archive';
    if (location.pathname === '/resellers') return 'Authorized Resellers';
    if (location.pathname === '/contact') return 'Contact & Inquiry';
    if (location.pathname === '/wishlist') return 'My Wishlist';
    if (location.pathname === '/login') return 'Sign In';
    if (location.pathname === '/signup') return 'Create Account';
    if (location.pathname === '/edit-profile') return 'Edit Profile';
    return null;
  };

  const pageTitle = getTitle();

  return (
    <header className="shrink-0 z-30 bg-[#F8F9FB]/95 backdrop-blur-md border-b border-[#E2E6EE]">
      <div className="flex items-center justify-between h-14 px-4">
        <div className="flex items-center gap-2.5 min-w-0">
          {isSubPage && (
            <button
              type="button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
              className="w-9 h-9 -ml-1.5 flex items-center justify-center rounded-full text-[#121826] hover:bg-[#EEF1F7] active:scale-95 transition"
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.75} />
            </button>
          )}

          {pageTitle ? (
            <span className="font-serif text-lg font-semibold tracking-wide text-[#121826] truncate">
              {pageTitle}
            </span>
          ) : (
            <Link to="/home" className="flex items-center gap-2 group">
              <img
                src="/logos/pscbath-logo.jpg"
                alt="PSCBATH"
                className="h-9 w-auto object-contain rounded-sm"
              />
            </Link>
          )}
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products, brands, and SKUs"
            className="w-9 h-9 flex items-center justify-center rounded-full text-[#121826] hover:bg-[#EEF1F7] active:scale-95 transition"
          >
            <Search className="w-[19px] h-[19px]" strokeWidth={1.75} />
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#121826] hover:bg-[#EEF1F7] active:scale-95 transition"
          >
            <Heart className="w-[19px] h-[19px]" strokeWidth={1.75} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#222B5E] text-white text-[10px] font-semibold flex items-center justify-center leading-none">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to="/profile"
            aria-label="Account profile"
            className="relative w-9 h-9 flex items-center justify-center rounded-full text-[#121826] hover:bg-[#EEF1F7] active:scale-95 transition"
          >
            {user?.avatar ? (
              <img
                src={user.avatar}
                alt={user.name || 'Profile'}
                className="w-7 h-7 rounded-full object-cover object-top ring-1 ring-[#222B5E]/25"
              />
            ) : (
              <User className="w-[19px] h-[19px]" strokeWidth={1.75} />
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
