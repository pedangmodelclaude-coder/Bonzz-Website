import { motion } from 'framer-motion';
import { Code2, Globe, Layers3 } from 'lucide-react';
import { playHover } from '../utils/soundEffects';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ROADMAP_STAGES = [
  {
    index: 'Tahap 1',
    title: 'Fondasi Bonzz Website',
    description:
      'Membangun tampilan putih-biru yang ringan, responsif, dan jelas untuk menjelaskan tujuan website sekaligus menyiapkan wadah rilis.',
    state: 'Fokus saat ini',
  },
  {
    index: 'Tahap 2',
    title: 'Penambahan Upcoming Apps',
    description:
      'Begitu proyek aplikasi pertama siap diperkenalkan ke publik, ringkasan fitur dan rencana rilisnya akan ditampilkan di katalog atas.',
    state: 'Berikutnya',
  },
  {
    index: 'Tahap 3',
    title: 'Publikasi & Pembaruan Resmi',
    description:
      'Setiap aplikasi yang sudah dirilis akan memiliki dokumentasi singkat, catatan pembaruan, serta tautan akses resmi yang aman.',
    state: 'Terjadwal nanti',
  },
];

export function AboutSection() {
  return (
    <section id="tentang" className="relative z-10 py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="max-w-2xl mb-12"
        >
          <p className="text-sm font-medium text-bonzz-blue mb-2">
            Penjelasan Website
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-bonzz-ink text-balance">
            Mengapa Bonzz Website dibuat?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-bonzz-body">
            Bukan aplikasi berat yang perlu dipasang, melainkan halaman web yang cepat,
            rapi, dan mudah diakses siapa saja dari perangkat mana pun.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid — single-level hairline cards, generous whitespace */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Card 01 — Wide anchor */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => playHover()}
            className="md:col-span-7 bonzz-frost-strong border border-bonzz-line rounded-3xl p-7 sm:p-9 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="w-11 h-11 rounded-xl bg-bonzz-tint text-bonzz-blue flex items-center justify-center mb-6">
              <Globe className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-bonzz-ink">
              01. Pusat Informasi & Rilis Resmi
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-bonzz-body max-w-[58ch]">
              Bonzz Website menjadi titik kumpul tunggal untuk seluruh informasi mengenai
              aplikasi buatan Bonzz. Pengunjung dapat langsung melihat apa yang sedang
              dipersiapkan, membaca penjelasan singkat tanpa gangguan, serta memastikan
              tautan yang dibuka berasal dari sumber resmi.
            </p>
          </motion.article>

          {/* Card 02 — Narrow ice accent */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.06, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => playHover()}
            className="md:col-span-5 bg-bonzz-ice/92 backdrop-blur-md border border-bonzz-line rounded-3xl p-7 sm:p-9 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="w-11 h-11 rounded-xl bg-white border border-bonzz-line text-bonzz-blue flex items-center justify-center mb-6">
              <Code2 className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-bonzz-ink">
              02. Cepat & Mudah Diakses
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-bonzz-body">
              Dibangun sebagai website yang ringan agar langsung terbuka mulus di ponsel
              maupun desktop. Setiap kali ada aplikasi baru, daftar rilis akan langsung
              diperbarui dengan rapi.
            </p>
          </motion.article>

          {/* Card 03 — Narrow white */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => playHover()}
            className="md:col-span-5 bonzz-frost-strong border border-bonzz-line rounded-3xl p-7 sm:p-9 transition-transform duration-200 hover:-translate-y-0.5"
          >
            <div className="w-11 h-11 rounded-xl bg-bonzz-tint text-bonzz-blue flex items-center justify-center mb-6">
              <Layers3 className="w-5 h-5" strokeWidth={1.8} aria-hidden="true" />
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-bonzz-ink">
              03. Ringan & Fokus Keterbacaan
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-bonzz-body">
              Menggunakan palet putih dan biru yang selaras dengan karakter Bonzz Website,
              tipografi modern yang tegas, serta animasi halus yang menghormati preferensi
              kenyamanan gerak perangkat pengunjung.
            </p>
          </motion.article>

          {/* Card 04 — Wide Roadmap block */}
          <motion.article
            id="alur-rilis"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.5, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="md:col-span-7 bonzz-frost-strong border border-bonzz-line rounded-3xl p-7 sm:p-9 scroll-mt-24"
          >
            <h3 className="font-display text-xl sm:text-2xl font-bold text-bonzz-ink">
              04. Alur Persiapan Rilis
            </h3>
            <p className="mt-2 text-sm text-bonzz-body">
              Gambaran sederhana bagaimana website ini berkembang hingga peluncuran aplikasi
              pertama.
            </p>

            <div className="mt-6 divide-y divide-bonzz-line">
              {ROADMAP_STAGES.map((stage) => (
                <div
                  key={stage.index}
                  className="py-4 first:pt-2 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-6"
                >
                  <div>
                    <p className="text-xs font-medium text-bonzz-muted mb-1 flex items-center gap-2">
                      <span>{stage.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-bonzz-blue">{stage.state}</span>
                    </p>
                    <h4 className="font-display text-base sm:text-lg font-semibold text-bonzz-ink">
                      {stage.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-bonzz-body max-w-[52ch]">
                      {stage.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
