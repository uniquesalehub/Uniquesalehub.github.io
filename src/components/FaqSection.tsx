import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/reviewContent';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section aria-labelledby="faq-heading" className="w-full px-page-margin">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        <h2
          id="faq-heading"
          className="font-headline text-headline-md md:text-headline-lg font-semibold text-soft-navy text-balance"
        >
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-gutter-sm">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-trigger-${item.id}`;

            return (
              <div
                key={item.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="w-full flex items-center justify-between gap-gutter-md p-gutter-lg text-left hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-soft-navy transition-colors duration-150 cursor-pointer"
                  >
                    <span className="font-body text-title-md font-bold text-soft-navy">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-[20px] h-[20px] text-light-secondary shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.2,0,0,1)] ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-gutter-lg pb-gutter-lg pt-gutter-sm border-t border-light-outline-variant/50"
                  >
                    <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
