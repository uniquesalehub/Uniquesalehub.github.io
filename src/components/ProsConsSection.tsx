import { Check, CheckCircle2, MinusCircle, X } from 'lucide-react';
import { CONS_LIST, PROS_LIST } from '../data/reviewContent';

export function ProsConsSection() {
  return (
    <section aria-labelledby="pros-cons-heading" className="w-full px-page-margin">
      <div className="max-w-3xl mx-auto flex flex-col gap-gutter-lg">
        <h2
          id="pros-cons-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg font-semibold text-soft-navy text-balance"
        >
          Pros &amp; Cons
        </h2>

        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant overflow-hidden">
          <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
              <CheckCircle2 className="w-[18px] h-[18px] text-success shrink-0" aria-hidden="true" />
              <h3 className="font-headline text-title-lg font-semibold text-soft-navy">Pros</h3>
            </div>
            <ul className="flex flex-col gap-gutter-sm">
              {PROS_LIST.map((pro) => (
                <li key={pro} className="flex items-start gap-gutter-xs">
                  <Check className="w-[16px] h-[16px] text-success shrink-0 mt-1" aria-hidden="true" />
                  <span className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                    {pro}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-gutter-md md:p-gutter-lg flex flex-col gap-gutter-md bg-light-surface-container-low/50">
            <div className="flex items-center gap-gutter-xs pb-gutter-sm border-b border-light-outline-variant">
              <MinusCircle className="w-[18px] h-[18px] text-light-secondary shrink-0" aria-hidden="true" />
              <h3 className="font-headline text-title-lg font-semibold text-soft-navy">Cons</h3>
            </div>
            <ul className="flex flex-col gap-gutter-sm">
              {CONS_LIST.map((con) => (
                <li key={con} className="flex items-start gap-gutter-xs">
                  <X className="w-[16px] h-[16px] text-light-secondary shrink-0 mt-1" aria-hidden="true" />
                  <span className="font-body text-body-sm md:text-body-md text-light-on-surface-variant text-pretty">
                    {con}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
