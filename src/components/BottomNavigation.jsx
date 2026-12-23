import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Home, LayoutGrid, Award, FileText, User } from 'lucide-react';

const leftItems = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/products', label: 'Products', icon: LayoutGrid },
];

const rightItems = [
  { to: '/resources', label: 'Resources', icon: FileText },
  { to: '/profile', label: 'Account', icon: User },
];

const springTransition = { type: 'spring', stiffness: 450, damping: 32 };

function SideNavItem({ to, label, icon: Icon }) {
  return (
    <NavLink
      to={to}
      aria-label={label}
      className={({ isActive }) =>
        `relative flex flex-col items-center justify-center h-full focus:outline-none ${
          isActive ? 'text-[#121826]' : 'text-[#9AA3B2] hover:text-[#475063]'
        }`
      }
    >
      {({ isActive }) => (
        <motion.div
          whileTap={{ scale: 0.9 }}
          transition={springTransition}
          className="relative flex flex-col items-center justify-center w-full h-full"
        >
          <motion.div
            animate={{ y: isActive ? -1 : 0, scale: isActive ? 1.06 : 1 }}
            transition={springTransition}
          >
            <Icon
              className={`w-[19px] h-[19px] transition-colors duration-200 ${
                isActive ? 'text-[#222B5E]' : ''
              }`}
              strokeWidth={isActive ? 2.15 : 1.75}
            />
          </motion.div>

          <AnimatePresence mode="popLayout" initial={false}>
            {isActive && (
              <motion.span
                key={label}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className="text-[10px] font-semibold text-[#121826] mt-1 leading-none tracking-tight"
              >
                {label}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </NavLink>
  );
}

export default function BottomNavigation() {
  return (
    <nav
      aria-label="Primary Bottom Navigation"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      className="relative shrink-0 z-30 bg-white border-t border-[#E2E6EE]/80 shadow-[0_-6px_24px_rgba(18,24,38,0.06)]"
    >
      <div className="grid grid-cols-5 items-center h-14 px-2 max-w-md mx-auto">
        {leftItems.map((item) => (
          <SideNavItem key={item.to} {...item} />
        ))}

        {/* Center Floating Circular Action Button */}
        <div className="flex items-center justify-center">
          <NavLink to="/brands" aria-label="Brands" className="focus:outline-none">
            {({ isActive }) => (
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                animate={{ scale: isActive ? 1.06 : 1 }}
                transition={springTransition}
                className={`-mt-7 w-12 h-12 rounded-full flex items-center justify-center text-white ring-[4px] ring-white shadow-[0_8px_20px_rgba(18,24,38,0.26)] transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#222B5E] ring-[#EEF1F7]'
                    : 'bg-gradient-to-br from-[#121826] to-[#222B5E]'
                }`}
              >
                <Award className="w-5 h-5" strokeWidth={1.9} />
              </motion.div>
            )}
          </NavLink>
        </div>

        {rightItems.map((item) => (
          <SideNavItem key={item.to} {...item} />
        ))}
      </div>
    </nav>
  );
}
