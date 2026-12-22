import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { playClick, playHover, playToggle } from '../utils/soundEffects';

const NAV_ITEMS = [
  { label: 'Tentang', href: '#tentang' },
  { label: 'Upcoming Apps', href: '#upcoming-apps' },
  { label: 'Alur Rilis', href: '#alur-rilis' },
  { label: 'FAQ', href: '#faq' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    playClick();
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bonzz-frost-strong border-b border-bonzz-line'
          : 'bg-white/65 backdrop-blur-md border-b border-bonzz-line/40'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#beranda"
          onClick={() => playClick()}
          onMouseEnter={() => playHover()}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-bonzz-ink hover:text-bonzz-blue transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bonzz-blue rounded"
        >
          Bonzz Website
        </a>

        {/* Zone 2: 4 clean single-line text nav links */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-bonzz-body"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => playClick()}
              onMouseEnter={() => playHover()}
              className="group relative py-1 hover:text-bonzz-ink transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bonzz-blue rounded"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="block h-[2px] w-full origin-left scale-x-0 bg-bonzz-blue transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kabari-saya"
            onClick={() => playClick()}
            onMouseEnter={() => playHover()}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-bonzz-blue rounded-xl hover:bg-bonzz-blue-dark active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bonzz-blue"
          >
            Kabari Saya
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileOpen}
            onClick={() => {
              const next = !mobileOpen;
              playToggle(next);
              setMobileOpen(next);
            }}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-bonzz-ink hover:bg-bonzz-tint transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bonzz-blue"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="h-[2px] origin-left bg-gradient-to-r from-bonzz-blue to-bonzz-sky"
      />

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            aria-label="Navigasi seluler"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bonzz-frost-strong border-b border-bonzz-line px-5 pb-5 pt-2"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="py-3 px-3 rounded-xl text-base font-medium text-bonzz-ink hover:bg-bonzz-tint hover:text-bonzz-blue transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#kabari-saya"
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-bonzz-blue rounded-xl hover:bg-bonzz-blue-dark transition-colors"
              >
                Kabari Saya
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
