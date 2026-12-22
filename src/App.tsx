/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'framer-motion';
import { AboutSection } from './components/AboutSection';
import { BackgroundArtwork } from './components/BackgroundArtwork';
import { FaqAndNotifySection } from './components/FaqAndNotifySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { SoundToggleButton } from './components/SoundToggleButton';
import { UpcomingAppsSection } from './components/UpcomingAppsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-white text-bonzz-ink">
        <BackgroundArtwork />
        <Header />
        <main>
          <HeroSection />
          <UpcomingAppsSection />
          <AboutSection />
          <FaqAndNotifySection />
        </main>
        <Footer />
        <SoundToggleButton />
      </div>
    </MotionConfig>
  );
}
