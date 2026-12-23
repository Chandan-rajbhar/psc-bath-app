import { useEffect, useRef, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import AppHeader from '../components/AppHeader';
import BottomNavigation from '../components/BottomNavigation';
import SearchBar from '../components/SearchBar';
import PageTransition from '../components/PageTransition';

export default function MainLayout() {
  const [searchOpen, setSearchOpen] = useState(false);
  const mainRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return (
    <div className="min-h-dvh w-full bg-[#F8F9FB] md:bg-[#E6EAF2] md:py-5 md:px-4 md:flex md:items-center md:justify-center">
      <div className="relative w-full md:w-[396px] h-dvh md:h-[min(852px,calc(100dvh-2.5rem))]">
        {/* Subtle device hardware buttons on desktop */}
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-24 w-[3px] h-6 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-34 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -left-[3px] top-48 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs"
        />
        <span
          aria-hidden="true"
          className="hidden md:block absolute -right-[3px] top-36 w-[3px] h-16 bg-[#2c3136] rounded-r-sm shadow-xs"
        />

        {/* Mobile App Screen Container */}
        <div className="relative flex flex-col w-full h-full bg-[#F8F9FB] text-[#121826] overflow-hidden md:rounded-[2.25rem] md:border-[6px] md:border-[#121826] md:shadow-[0_24px_60px_rgba(18,24,38,0.22)]">
          <AppHeader onOpenSearch={() => setSearchOpen(true)} />

          <main
            ref={mainRef}
            className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar scroll-smooth"
          >
            <PageTransition>
              <div className="min-h-full flex flex-col pb-4">
                <Outlet />
              </div>
            </PageTransition>
          </main>

          <BottomNavigation />
          <SearchBar isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
        </div>
      </div>
    </div>
  );
}
