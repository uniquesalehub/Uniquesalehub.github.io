import { MailCheck, NotebookPen, PenTool } from 'lucide-react';
import { WHAT_IS_IT_ITEMS, type WhatIsItItem } from '../data/reviewContent';

function renderCardIcon(icon: WhatIsItItem['icon']) {
  switch (icon) {
    case 'quiz':
      return <NotebookPen className="w-[19px] h-[19px]" aria-hidden="true" />;
    case 'sketch':
      return <PenTool className="w-[19px] h-[19px]" aria-hidden="true" />;
    case 'delivery':
      return <MailCheck className="w-[19px] h-[19px]" aria-hidden="true" />;
  }
}

export function WhatIsItSection() {
  return (
    <section aria-labelledby="what-is-it-heading" className="w-full px-page-margin">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="what-is-it-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg font-semibold text-soft-navy text-balance"
          >
            What is it?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-prose text-pretty">
            Soulmate Sketch is an online digital keepsake service that pairs a short questionnaire with a custom-drawn portrait and written reading.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-md items-stretch">
          {WHAT_IS_IT_ITEMS.map((item) => (
            <article
              key={item.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm"
            >
              <header className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-rose-gold-soft text-light-secondary shrink-0">
                  {renderCardIcon(item.icon)}
                </span>
                <h3 className="font-headline text-title-lg font-semibold text-soft-navy">
                  {item.title}
                </h3>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
