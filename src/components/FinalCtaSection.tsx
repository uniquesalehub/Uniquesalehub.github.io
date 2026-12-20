import { ArrowRight } from 'lucide-react';

interface FinalCtaSectionProps {
  onStartQuiz: () => void;
}

export function FinalCtaSection({ onStartQuiz }: FinalCtaSectionProps) {
  return (
    <section id="quiz-cta" aria-label="Final call to action" className="w-full px-page-margin">
      <div className="max-w-3xl mx-auto bg-soft-navy text-light-on-primary-container rounded-lg p-gutter-lg sm:p-gutter-xl flex flex-col items-center text-center gap-gutter-md border border-rose-gold/40">
        <h2 className="font-headline text-headline-md md:text-headline-lg-mobile font-semibold text-light-on-primary text-balance">
          Curious to See What Your Quiz Reveals?
        </h2>
        <p className="font-body text-body-md text-light-on-primary-container max-w-prose text-pretty">
          Take the five-question assessment right here as a private preview and decide for yourself—orders on the official site come with a 60-day refund window if it is not for you.
        </p>
        <button
          type="button"
          onClick={onStartQuiz}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-xl py-gutter-md rounded-[8px] bg-rose-gold-soft text-light-on-secondary-container font-label text-label-md sm:text-label-lg font-bold border border-rose-gold hover:bg-cream-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-gold transition-colors duration-150 ease-out whitespace-nowrap cursor-pointer"
        >
          <span>Try the Soulmate Sketch Quiz</span>
          <ArrowRight className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
