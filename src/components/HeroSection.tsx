import { ArrowRight } from 'lucide-react';

interface HeroSectionProps {
  onStartQuiz: () => void;
}

export function HeroSection({ onStartQuiz }: HeroSectionProps) {
  return (
    <header className="w-full bg-light-surface-container-low border-b border-light-outline-variant px-page-margin py-gutter-xl md:py-section">
      <div className="max-w-3xl mx-auto flex flex-col items-start gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm text-light-secondary">
          <span className="font-label text-label-md font-bold tracking-wide">
            Soulmate Sketch Review
          </span>
          <span aria-hidden="true" className="text-rose-gold">
            ·
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Independent Editorial Guide
          </span>
        </div>

        <h1 className="font-headline text-display-lg-mobile md:text-display-lg font-semibold text-soft-navy text-balance">
          Soulmate Sketch: An Honest Review
        </h1>

        <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
          A clear, unhurried look at how the personalized portrait service works, what arrives in your inbox, and whether it is worth trying in 2026.
        </p>

        <div className="pt-gutter-xs flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm w-full sm:w-auto">
          <button
            type="button"
            onClick={onStartQuiz}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-md rounded-[8px] bg-soft-navy text-light-on-primary font-label text-label-lg font-bold border border-rose-gold/50 shadow-sm hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-navy transition-colors duration-150 ease-out whitespace-nowrap cursor-pointer"
          >
            <span>Try the Soulmate Sketch Quiz</span>
            <ArrowRight className="w-[18px] h-[18px] text-rose-gold shrink-0" aria-hidden="true" />
          </button>
          <a
            href="#what-is-it-heading"
            className="inline-flex items-center justify-center px-gutter-md py-gutter-sm text-body-md font-bold text-soft-navy hover:text-light-secondary underline underline-offset-4 decoration-rose-gold/70 transition-colors duration-150 whitespace-nowrap"
          >
            Read the full review
          </a>
        </div>
      </div>
    </header>
  );
}
