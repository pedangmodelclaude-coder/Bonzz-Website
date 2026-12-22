import { motion } from 'framer-motion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { playClick, playHover } from '../utils/soundEffects';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative z-10 min-h-[100svh] pt-24 pb-16 sm:pt-28 sm:pb-20 flex flex-col justify-between"
    >
      <div className="max-w-6xl w-full mx-auto px-5 sm:px-8 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Left focal editorial copy leaving the right viewport open for the Bonzz Website artwork */}
          <div className="lg:col-span-7">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
              className="text-sm font-medium text-bonzz-blue mb-5 flex flex-wrap items-center gap-2"
            >
              <span>Portal Resmi</span>
              <span aria-hidden="true" className="text-bonzz-line">
                ·
              </span>
              <span className="text-bonzz-body">Pusat Rilis & Informasi</span>
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: EASE_OUT_EXPO }}
              className="font-display font-extrabold tracking-[-0.03em] text-bonzz-ink text-balance leading-[1.05]"
              style={{ fontSize: 'clamp(2.45rem, 5.2vw, 4.35rem)' }}
            >
              Rumah digital untuk aplikasi buatan Bonzz.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE_OUT_EXPO }}
              className="mt-6 text-base sm:text-lg leading-relaxed text-bonzz-body max-w-[56ch]"
            >
              Bonzz Website adalah pusat informasi dan publikasi resmi untuk memperkenalkan
              setiap aplikasi buatan Bonzz sebelum dirilis. Saat ini website berfokus
              menyiapkan fondasi terbaik sebelum daftar aplikasi pertama diumumkan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT_EXPO }}
              className="mt-9 flex flex-wrap items-center gap-5"
            >
              <a
                href="#upcoming-apps"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-bonzz-blue rounded-xl hover:bg-bonzz-blue-dark active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bonzz-blue"
              >
                <span>Lihat Upcoming Apps</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#tentang"
                onClick={() => playClick()}
                onMouseEnter={() => playHover()}
                className="inline-flex items-center gap-1.5 py-2 text-sm sm:text-base font-semibold text-bonzz-ink hover:text-bonzz-blue transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bonzz-blue rounded"
              >
                <span>Kenali website ini</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>
          </div>

          {/* Open breathing space on desktop so the Bonzz Website background illustration is clearly showcased */}
          <div className="hidden lg:block lg:col-span-5 h-[420px]" aria-hidden="true" />
        </div>
      </div>

      {/* Quiet hairline summary strip anchored cleanly below the hero */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.3, ease: EASE_OUT_EXPO }}
        className="max-w-6xl w-full mx-auto px-5 sm:px-8 mt-12"
      >
        <div className="bonzz-frost border border-bonzz-line rounded-2xl px-6 py-5 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-0 sm:divide-x sm:divide-bonzz-line">
          <div className="sm:pr-6">
            <p className="text-xs font-medium text-bonzz-muted">Status Website</p>
            <p className="mt-1 font-display text-lg font-semibold text-bonzz-ink">
              Fondasi Siap Digunakan
            </p>
          </div>
          <div className="sm:px-6">
            <p className="text-xs font-medium text-bonzz-muted">Daftar Upcoming Apps</p>
            <p className="mt-1 font-display text-lg font-semibold text-bonzz-ink tabular-nums">
              0 Aplikasi Terdaftar
            </p>
          </div>
          <div className="sm:pl-6">
            <p className="text-xs font-medium text-bonzz-muted">Jenis Platform</p>
            <p className="mt-1 font-display text-lg font-semibold text-bonzz-ink">
              Website Resmi Bonzz
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
