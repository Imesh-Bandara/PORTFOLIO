import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../../data/profile';

interface NavbarProps {
  onDownloadCv: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onDownloadCv }) => {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  const useSolidBackdrop = scrolled || !isHome;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          useSolidBackdrop
            ? 'bg-[#090909]/92 backdrop-blur-xl border-b border-white/10 py-3.5 shadow-[0_12px_40px_-20px_rgba(0,0,0,0.9)]'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            onClick={() => setDrawerOpen(false)}
            className="group inline-flex items-center font-display text-xl sm:text-2xl font-extrabold tracking-tight text-white"
          >
            <span>IMESH</span>
            <span className="text-[#C5A46D] transition-transform duration-300 group-hover:scale-125">
              .
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  to={item.href}
                  className={`relative py-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors ${
                    isActive ? 'text-[#E2C99C]' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C5A46D]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}

            <button
              type="button"
              onClick={onDownloadCv}
              className="ml-2 inline-flex items-center gap-2 rounded-full border border-[#C5A46D]/70 bg-[#C5A46D] px-4 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#090909] transition-all hover:bg-[#E2C99C] hover:shadow-[0_0_24px_-4px_rgba(197,164,109,0.55)] cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </button>
          </nav>

          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={onDownloadCv}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A46D] px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#090909]"
            >
              <Download className="h-3 w-3" />
              CV
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#121212]/80 text-white hover:border-[#C5A46D]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-md lg:hidden"
            onClick={() => setDrawerOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-full w-full max-w-xs flex-col justify-between border-l border-white/10 bg-[#090909] p-7"
              aria-label="Mobile navigation drawer"
            >
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <span className="font-display text-xl font-extrabold text-white">
                    {PROFILE.brandLogo}
                  </span>
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    aria-label="Close navigation menu"
                    className="rounded-full border border-white/15 p-2 text-[#A1A1AA] hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-2">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.id}
                        to={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#181818] text-[#E2C99C] border border-[#C5A46D]/30'
                            : 'text-[#A1A1AA] hover:bg-[#121212] hover:text-white'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span className="font-mono-tech text-[10px] text-[#C5A46D]/70">
                          0{idx + 1}
                        </span>
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onDownloadCv();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#C5A46D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#090909]"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </button>
                <p className="text-center font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#A1A1AA]">
                  {PROFILE.location}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
