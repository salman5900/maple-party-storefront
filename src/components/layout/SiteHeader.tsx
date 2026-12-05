import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { MapleMark } from '../brand/MapleMark';
import { EASE_OUT_EXPO } from '../motion/Reveal';
import { usePartyBagStore, useTotalBagCount } from '../../store/usePartyBagStore';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/catalog', label: 'Catalog' },
  { to: '/custom-boards', label: 'Custom Boards' },
  { to: '/showcase', label: 'Showcase' },
  { to: '/about', label: 'About' },
] as const;

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const bagCount = useTotalBagCount();
  const openDrawer = usePartyBagStore((state) => state.openDrawer);

  return (
    <header className="sticky top-0 z-40 editorial-navbar">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="flex shrink-0 items-center gap-2.5 text-[#1F161A] no-underline"
        >
          <MapleMark className="h-9 w-9 shrink-0" />
          <div className="leading-tight">
            <span className="font-display block text-xl tracking-tight text-[#1F161A]">
              Maple Party
            </span>
            <span className="hidden text-[11px] font-medium tracking-wide text-[#635259] sm:block">
              Kannur &amp; Taliparamba
            </span>
          </div>
        </Link>

        <LayoutGroup id="header-nav">
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium no-underline transition-colors ${
                    isActive ? 'text-[#1F161A]' : 'text-[#635259] hover:text-[#1F161A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {isActive ? (
                      <motion.span
                        layoutId="header-nav-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute right-0 -bottom-1 left-0 h-0.5 rounded-full bg-[#C59B5F]"
                      />
                    ) : null}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </LayoutGroup>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open Party Bag (${bagCount} ${bagCount === 1 ? 'item' : 'items'})`}
            className="inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#4A152C] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#360E20]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#C59B5F]" aria-hidden="true" />
            <span>Bag</span>
            <motion.span
              key={bagCount}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 460, damping: 24 }}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#FFFFFF]/15 px-1.5 text-xs font-semibold tabular-nums text-[#F7EBF0]"
            >
              {bagCount}
            </motion.span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E5D2DA] bg-[#FFFFFF] text-[#1F161A] transition-colors hover:bg-[#F0DFE6] md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.nav
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            aria-label="Mobile navigation"
            className="border-t border-[#E5D2DA] bg-[#F7EBF0] px-4 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-sm font-medium no-underline ${
                        isActive
                          ? 'bg-[#4A152C] text-[#FFFFFF]'
                          : 'text-[#1F161A] hover:bg-[#F0DFE6]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
