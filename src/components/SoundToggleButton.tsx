import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { useState } from 'react';
import {
  isSoundEnabled,
  playSoundToggleOn,
  setSoundEnabled,
} from '../utils/soundEffects';

export function SoundToggleButton() {
  const [enabled, setEnabled] = useState<boolean>(() => isSoundEnabled());

  const handleToggle = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
    if (next) {
      playSoundToggleOn();
    }
  };

  return (
    <motion.button
      type="button"
      onClick={handleToggle}
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.95 }}
      aria-label={enabled ? 'Matikan efek suara' : 'Aktifkan efek suara'}
      aria-pressed={enabled}
      title={enabled ? 'Efek suara aktif' : 'Efek suara mati'}
      className={`fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 px-3.5 h-11 rounded-xl border text-xs font-semibold transition-colors duration-200 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-bonzz-blue ${
        enabled
          ? 'bonzz-frost-strong border-bonzz-line text-bonzz-ink hover:border-bonzz-blue hover:text-bonzz-blue'
          : 'bg-white/90 border-bonzz-line text-bonzz-muted hover:text-bonzz-ink'
      }`}
    >
      {enabled ? (
        <Volume2 className="w-4 h-4 text-bonzz-blue shrink-0" aria-hidden="true" />
      ) : (
        <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
      )}
      <span className="hidden sm:inline whitespace-nowrap">
        {enabled ? 'Suara Aktif' : 'Suara Mati'}
      </span>
    </motion.button>
  );
}
