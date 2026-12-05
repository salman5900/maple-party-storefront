import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check } from 'lucide-react';
import { usePartyBagStore } from '../../store/usePartyBagStore';
import { PartyBagDrawer } from '../bag/PartyBagDrawer';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  const toastMessage = usePartyBagStore((state) => state.toastMessage);
  const clearToast = usePartyBagStore((state) => state.clearToast);
  const openDrawer = usePartyBagStore((state) => state.openDrawer);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => clearToast(), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage, clearToast]);

  return (
    <div className="flex min-h-screen flex-col bg-[#F7EBF0] text-[#1F161A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#4A152C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFFFF]"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main-content" className="min-h-[calc(100vh-4rem)] flex-1">
        {children}
      </main>

      <SiteFooter />
      <PartyBagDrawer />

      <div aria-live="polite" className="pointer-events-none fixed right-4 bottom-4 z-40">
        <AnimatePresence>
          {toastMessage ? (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-[#C59B5F]/50 bg-[#1F161A] px-4 py-3 text-xs font-medium text-[#F7EBF0] shadow-[0_12px_28px_rgba(31,22,26,0.18)]"
            >
              <Check className="h-4 w-4 shrink-0 text-[#C59B5F]" aria-hidden="true" />
              <span>{toastMessage}</span>
              <button
                type="button"
                onClick={() => {
                  clearToast();
                  openDrawer();
                }}
                className="cursor-pointer font-semibold text-[#C59B5F] underline hover:text-[#FFFFFF]"
              >
                View Bag
              </button>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
