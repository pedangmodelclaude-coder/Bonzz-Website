import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, Trash2 } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import {
  playClear,
  playError,
  playHover,
  playSuccess,
  playToggle,
} from '../utils/soundEffects';

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];
const STORAGE_KEY = 'bonzz_website_notify_email';

const FAQ_ITEMS = [
  {
    question: 'Apa bedanya Bonzz Website dengan aplikasi yang akan dirilis?',
    answer:
      'Bonzz Website adalah halaman web yang berfungsi sebagai portal informasi dan etalase rilis. Aplikasi-aplikasi yang akan dibuat nanti adalah produk terpisah yang tautan dan penjelasannya akan dipublikasikan melalui website ini.',
  },
  {
    question: 'Kenapa bagian Upcoming Apps masih kosong sekarang?',
    answer:
      'Daftar Upcoming Apps sengaja dikosongkan agar tidak menampilkan proyek contoh atau informasi palsu. Setiap kartu aplikasi baru akan ditambahkan begitu benar-benar memasuki tahap persiapan rilis.',
  },
  {
    question: 'Apakah ada efek suara saat berinteraksi di website ini?',
    answer:
      'Ya. Bonzz Website dilengkapi efek suara ringan pada tombol, tab, dan menu agar interaksi terasa lebih hidup. Kamu bisa menyalakan atau mematikannya kapan saja melalui tombol suara di pojok kanan bawah.',
  },
  {
    question: 'Bagaimana cara kerja form Kabari Saya di halaman ini?',
    answer:
      'Saat ini alamat email yang kamu masukkan disimpan langsung di penyimpanan lokal perangkatmu sebagai pengingat. Ketika layanan daftar kirim resmi sudah aktif, form ini siap langsung digunakan.',
  },
];

export function FaqAndNotifySection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [email, setEmail] = useState('');
  const [savedEmail, setSavedEmail] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const existing = window.localStorage.getItem(STORAGE_KEY);
      if (existing) {
        setSavedEmail(existing);
      }
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);

    if (!isValid) {
      playError();
      setErrorMsg('Masukkan alamat email yang valid agar bisa disimpan.');
      return;
    }

    playSuccess();
    setErrorMsg(null);
    setSavedEmail(trimmed);
    setEmail('');

    try {
      window.localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Keep UI confirmation working even if storage is disabled
    }
  };

  const handleClearSaved = () => {
    playClear();
    setSavedEmail(null);
    setErrorMsg(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section className="relative z-10 py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        {/* FAQ Accordion */}
        <motion.div
          id="faq"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
          className="lg:col-span-7 scroll-mt-24"
        >
          <p className="text-sm font-medium text-bonzz-blue mb-2">
            Pertanyaan Umum
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-bonzz-ink text-balance mb-8">
            Hal penting seputar Bonzz Website
          </h2>

          <div className="bonzz-frost-strong border border-bonzz-line rounded-3xl divide-y divide-bonzz-line overflow-hidden">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => {
                      const nextOpen = !isOpen;
                      playToggle(nextOpen);
                      setOpenIndex(nextOpen ? idx : null);
                    }}
                    onMouseEnter={() => playHover()}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-bonzz-tint/45 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-bonzz-blue"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-bonzz-ink">
                      {item.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                      className="shrink-0 text-bonzz-blue"
                    >
                      <ChevronDown className="w-5 h-5" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pt-1 text-sm sm:text-base leading-relaxed text-bonzz-body max-w-[60ch]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Release Interest / Notify Form */}
        <motion.div
          id="kabari-saya"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="lg:col-span-5 scroll-mt-24 lg:mt-14"
        >
          <div className="bg-bonzz-blue text-white rounded-3xl p-7 sm:p-9">
            <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-balance">
              Kabari saat aplikasi pertama hadir
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-white/85">
              Catat alamat emailmu untuk persiapan pengumuman rilis pertama dari Bonzz
              Website. Data disimpan lokal pada perangkatmu tanpa dikirim ke pihak ketiga.
            </p>

            {savedEmail ? (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="mt-7 bg-white/14 border border-white/25 rounded-2xl p-5"
              >
                <div className="flex items-start gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white text-bonzz-blue flex items-center justify-center shrink-0">
                    <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-sm text-white">
                      Email tersimpan di perangkat ini
                    </p>
                    <p className="mt-1 text-sm text-white/85 break-all">{savedEmail}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleClearSaved}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/90 hover:text-white underline underline-offset-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white rounded"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Hapus atau ganti email</span>
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-3">
                <div>
                  <label htmlFor="notify-email" className="block text-sm font-medium text-white mb-2">
                    Alamat email
                  </label>
                  <input
                    id="notify-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder="nama@email.com"
                    autoComplete="email"
                    className="w-full px-4 py-3 rounded-xl bg-white text-bonzz-ink placeholder:text-bonzz-muted/80 text-sm sm:text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  />
                  {errorMsg && (
                    <p role="alert" className="mt-2 text-xs font-medium text-white">
                      {errorMsg}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  onMouseEnter={() => playHover()}
                  className="w-full px-5 py-3 text-sm sm:text-base font-semibold text-bonzz-ink bg-white rounded-xl hover:bg-bonzz-tint active:scale-[0.99] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Simpan Pengingat
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
