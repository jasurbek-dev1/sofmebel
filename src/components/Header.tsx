import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

const NAV = [
  { label: 'Katalog', href: '#katalog' },
  { label: 'Xizmatlar', href: '#xizmatlar' },
  { label: 'Biz haqimizda', href: '#biz-haqimizda' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { count, open } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass border-b border-black/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto max-w-8xl px-5 sm:px-8 flex items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <span className="font-display text-2xl font-bold tracking-tightest text-ink">
            SOF<span className="text-accent">.</span>MEBEL
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="relative text-sm font-medium text-ink/70 hover:text-ink transition-colors group"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-accent transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={open}
            aria-label="Savat"
            className="relative grid place-items-center h-11 w-11 rounded-full hover:bg-black/5 transition-colors"
          >
            <ShoppingBag size={20} strokeWidth={1.6} />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-0.5 -right-0.5 grid place-items-center h-5 min-w-5 px-1 rounded-full bg-accent text-white text-[11px] font-semibold"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <a
            href="#katalog"
            className="hidden sm:inline-flex items-center h-11 px-5 rounded-full bg-accent text-white text-sm font-semibold hover:bg-accent-dark transition-colors active:scale-95"
          >
            Buyurtma berish
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden grid place-items-center h-11 w-11 rounded-full hover:bg-black/5"
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass border-t border-black/5"
          >
            <div className="px-5 py-4 flex flex-col gap-1">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-3 rounded-xl text-base font-medium text-ink/80 hover:bg-black/5"
                >
                  {n.label}
                </a>
              ))}
              <a
                href="#katalog"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex justify-center items-center h-12 px-5 rounded-full bg-accent text-white text-sm font-semibold"
              >
                Buyurtma berish
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
