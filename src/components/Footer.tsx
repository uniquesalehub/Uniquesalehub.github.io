import type { LegalDocKey } from '../data/reviewContent';

interface FooterProps {
  onOpenLegal: (doc: LegalDocKey) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  return (
    <footer className="w-full bg-light-surface-container-low border-t border-light-outline-variant px-page-margin py-gutter-xl">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-center sm:text-left">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-lg font-semibold text-soft-navy">
            Soulmate Sketch Review
          </span>
          <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
            Independent editorial review. For entertainment purposes only.
          </p>
        </div>

        <nav aria-label="Footer legal links" className="flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => onOpenLegal('privacy')}
            className="font-label text-label-md font-bold text-soft-navy hover:text-light-secondary underline underline-offset-4 transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            Privacy Policy
          </button>
          <button
            type="button"
            onClick={() => onOpenLegal('disclaimer')}
            className="font-label text-label-md font-bold text-soft-navy hover:text-light-secondary underline underline-offset-4 transition-colors duration-150 whitespace-nowrap cursor-pointer"
          >
            Disclaimer
          </button>
        </nav>
      </div>
    </footer>
  );
}
