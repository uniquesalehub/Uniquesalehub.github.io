import { useState } from 'react';
import { DisclosureBanner } from './components/DisclosureBanner';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LegalModal } from './components/LegalModal';
import { ProsConsSection } from './components/ProsConsSection';
import { QuizModal } from './components/QuizModal';
import { WhatIsItSection } from './components/WhatIsItSection';
import { WhoIsItForSection } from './components/WhoIsItForSection';
import type { LegalDocKey } from './data/reviewContent';

export default function App() {
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [activeLegalDoc, setActiveLegalDoc] = useState<LegalDocKey | null>(null);

  return (
    <div id="top" className="min-h-screen flex flex-col bg-cream-white text-light-on-surface font-body">
      <DisclosureBanner />

      <main className="flex-1 flex flex-col gap-section pb-section">
        <HeroSection onStartQuiz={() => setIsQuizOpen(true)} />
        <WhatIsItSection />
        <ProsConsSection />
        <WhoIsItForSection />
        <FaqSection />
        <FinalCtaSection onStartQuiz={() => setIsQuizOpen(true)} />
      </main>

      <Footer onOpenLegal={(doc) => setActiveLegalDoc(doc)} />

      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
      <LegalModal docKey={activeLegalDoc} onClose={() => setActiveLegalDoc(null)} />
    </div>
  );
}
