import { useEffect } from 'react';
import { X } from 'lucide-react';
import { LEGAL_DOCUMENTS, type LegalDocKey } from '../data/reviewContent';

interface LegalModalProps {
  docKey: LegalDocKey | null;
  onClose: () => void;
}

export function LegalModal({ docKey, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!docKey) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [docKey, onClose]);

  if (!docKey) return null;

  const doc = LEGAL_DOCUMENTS[docKey];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/60 p-page-margin"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-cream-white border border-light-outline-variant rounded-lg shadow-xl flex flex-col">
        <div className="flex items-start justify-between gap-gutter-md px-gutter-lg pt-gutter-lg pb-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <h2
              id="legal-modal-title"
              className="font-headline text-headline-md font-semibold text-soft-navy"
            >
              {doc.title}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">{doc.updated}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${doc.title}`}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-soft-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-navy transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          {doc.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="font-body text-body-md text-light-on-surface-variant text-pretty"
            >
              {paragraph}
            </p>
          ))}

          <div className="pt-gutter-sm flex justify-end border-t border-light-outline-variant/60">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm min-h-[40px] rounded-[8px] bg-soft-navy text-light-on-primary font-label text-label-md font-bold hover:bg-light-primary transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
