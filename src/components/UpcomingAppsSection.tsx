import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, Compass, Layers } from 'lucide-react';
import { useState } from 'react';
import { playClick, playHover, playTabSwitch } from '../utils/soundEffects';

type ReleaseTab = 'upcoming' | 'released';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function UpcomingAppsSection() {
  const [activeTab, setActiveTab] = useState<ReleaseTab>('upcoming');

  return (
    <section
      id="upcoming-apps"
      className="relative z-10 py-20 sm:py-28 scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section header with functional segmented filter control */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-bonzz-blue mb-2">
              Katalog Aplikasi
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-bonzz-ink text-balance">
              Upcoming Apps
            </h2>
            <p className="mt-3 text-base leading-relaxed text-bonzz-body">
              Seluruh aplikasi buatan Bonzz yang sedang disiapkan maupun yang sudah meluncur
              resmi akan ditampilkan langsung di halaman ini.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter status rilis aplikasi"
            className="inline-flex items-center p-1 bg-bonzz-tint border border-bonzz-line rounded-xl self-start md:self-auto"
          >
            {(
              [
                { id: 'upcoming', label: 'Upcoming Apps' },
                { id: 'released', label: 'Sudah Dirilis' },
              ] as const
            ).map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => {
                    if (tab.id !== activeTab) {
                      playTabSwitch();
                      setActiveTab(tab.id);
                    }
                  }}
                  onMouseEnter={() => playHover()}
                  className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bonzz-blue ${
                    isActive ? 'text-bonzz-ink' : 'text-bonzz-body hover:text-bonzz-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="releaseTabIndicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-white rounded-lg shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Quiet unboxed metadata line */}
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-bonzz-muted mb-5 tabular-nums">
          <span>0 Aplikasi</span>
          <span aria-hidden="true">·</span>
          <span>
            {activeTab === 'upcoming'
              ? 'Belum ada daftar mendatang'
              : 'Belum ada arsip rilis'}
          </span>
          <span aria-hidden="true">·</span>
          <span>Diperbarui langsung saat ada rilis baru</span>
        </div>

        {/* Single-elevation frosted empty showcase */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
          className="bonzz-frost-strong border border-bonzz-line rounded-3xl px-6 py-16 sm:px-12 sm:py-20 text-center"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
              className="max-w-lg mx-auto flex flex-col items-center"
            >
              {/* Clean animated orbital emblem — compositor-only rotation */}
              <div className="relative w-24 h-24 flex items-center justify-center mb-8">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 96 96"
                  className="absolute inset-0 w-full h-full animate-bonzz-spin-slow text-bonzz-line"
                >
                  <circle
                    cx="48"
                    cy="48"
                    r="44"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeDasharray="6 8"
                  />
                </svg>
                <div className="w-16 h-16 rounded-2xl bg-bonzz-tint border border-bonzz-line flex items-center justify-center text-bonzz-blue">
                  {activeTab === 'upcoming' ? (
                    <Layers className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" />
                  ) : (
                    <Compass className="w-7 h-7" strokeWidth={1.75} aria-hidden="true" />
                  )}
                </div>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-bonzz-ink text-balance">
                {activeTab === 'upcoming'
                  ? 'Belum ada aplikasi yang diumumkan.'
                  : 'Belum ada aplikasi yang dirilis.'}
              </h3>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-bonzz-body">
                {activeTab === 'upcoming'
                  ? 'Ruang Upcoming Apps sengaja dikosongkan terlebih dahulu agar setiap aplikasi yang muncul nanti benar-benar sudah siap diperkenalkan. Daftar resmi akan langsung ditambahkan begitu tahap persiapan selesai.'
                  : 'Arsip rilis resmi masih kosong karena Bonzz Website belum meluncurkan aplikasi pertamanya. Setelah perilisan dimulai, seluruh catatan versi dan tautan akses akan tersedia di sini.'}
              </p>

              <a
                href="#kabari-saya"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="mt-8 inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-bonzz-blue bg-bonzz-tint hover:bg-bonzz-blue hover:text-white rounded-xl transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bonzz-blue"
              >
                <span>Dapatkan Info Saat Ada Rilis</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
