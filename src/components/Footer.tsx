import { playClick, playHover } from '../utils/soundEffects';

export function Footer() {
  return (
    <footer className="relative z-10 bonzz-frost-strong border-t border-bonzz-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <a
            href="#beranda"
            onClick={() => playClick()}
            onMouseEnter={() => playHover()}
            className="font-display text-lg font-bold tracking-tight text-bonzz-ink hover:text-bonzz-blue transition-colors"
          >
            Bonzz Website
          </a>
          <p className="mt-1 text-sm text-bonzz-muted">
            © 2026 Bonzz Website. Seluruh hak cipta dilindungi.
          </p>
        </div>

        <nav
          aria-label="Navigasi bawah"
          className="flex flex-wrap items-center gap-6 text-sm font-medium text-bonzz-body"
        >
          <a
            href="#tentang"
            onClick={() => playClick()}
            onMouseEnter={() => playHover()}
            className="hover:text-bonzz-blue transition-colors whitespace-nowrap"
          >
            Tentang
          </a>
          <a
            href="#upcoming-apps"
            onClick={() => playClick()}
            onMouseEnter={() => playHover()}
            className="hover:text-bonzz-blue transition-colors whitespace-nowrap"
          >
            Upcoming Apps
          </a>
          <a
            href="#alur-rilis"
            onClick={() => playClick()}
            onMouseEnter={() => playHover()}
            className="hover:text-bonzz-blue transition-colors whitespace-nowrap"
          >
            Alur Rilis
          </a>
          <a
            href="#faq"
            onClick={() => playClick()}
            onMouseEnter={() => playHover()}
            className="hover:text-bonzz-blue transition-colors whitespace-nowrap"
          >
            FAQ
          </a>
        </nav>
      </div>
    </footer>
  );
}
