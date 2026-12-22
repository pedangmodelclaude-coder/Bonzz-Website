import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';

const BACKGROUND_IMAGE_URL = `${import.meta.env.BASE_URL}assets/aistudio/file_00000000717c8211af452fa43df9afb4_2865029f.png`;

export function BackgroundArtwork() {
  const [imageError, setImageError] = useState(false);
  const { scrollYProgress } = useScroll();

  const yOffset = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const scaleValue = useTransform(scrollYProgress, [0, 0.6, 1], [1, 1.04, 1.07]);
  const veilOpacity = useTransform(scrollYProgress, [0, 0.28, 0.7, 1], [0.06, 0.56, 0.74, 0.8]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-white"
    >
      {/* Subtle white-blue radial atmosphere matching the Bonzz illustration palette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 78% 22%, rgba(0, 163, 255, 0.14) 0%, rgba(234, 243, 255, 0.65) 38%, rgba(255, 255, 255, 1) 76%)',
        }}
      />

      {/* Crisp geometric grid pattern for subtle structure */}
      <div className="absolute inset-0 bonzz-grid-pattern opacity-70" />

      {/* User-provided Bonzz Website illustration as the live scrolling website background */}
      {!imageError ? (
        <motion.div
          style={{ y: yOffset, scale: scaleValue }}
          className="absolute inset-0 flex items-center justify-end lg:pr-[3%] will-change-transform"
        >
          <div className="relative w-full h-full flex items-center justify-center lg:justify-end">
            <img
              src={BACKGROUND_IMAGE_URL}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="w-[108%] max-w-[940px] lg:w-[66vw] lg:max-w-[960px] h-auto max-h-[90vh] object-contain opacity-40 sm:opacity-55 lg:opacity-95 select-none animate-bonzz-float lg:translate-y-4"
            />
          </div>
        </motion.div>
      ) : (
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 75% 40%, rgba(0, 87, 255, 0.14), rgba(0, 163, 255, 0.06) 45%, transparent 72%)',
          }}
        />
      )}

      {/* Left-to-right contrast gradient so hero text remains crisp while the right artwork stays vivid */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.96) 0%, rgba(255,255,255,0.88) 38%, rgba(255,255,255,0.22) 66%, rgba(255,255,255,0.04) 100%)',
        }}
      />

      {/* Scroll-responsive white veil so lower explanatory copy stays high-contrast */}
      <motion.div
        style={{ opacity: veilOpacity }}
        className="absolute inset-0 bg-white will-change-opacity"
      />
    </div>
  );
}
