import { Compass, Heart, Info } from 'lucide-react';
import { AUDIENCE_POINTS, type AudiencePoint } from '../data/reviewContent';

function renderAudienceIcon(icon: AudiencePoint['icon']) {
  switch (icon) {
    case 'heart':
      return <Heart className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />;
    case 'compass':
      return <Compass className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />;
    case 'info':
      return <Info className="w-[18px] h-[18px] text-light-secondary shrink-0 mt-0.5" aria-hidden="true" />;
  }
}

export function WhoIsItForSection() {
  return (
    <section aria-labelledby="who-is-it-for-heading" className="w-full px-page-margin">
      <div className="max-w-3xl mx-auto bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md">
        <h2
          id="who-is-it-for-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg font-semibold text-soft-navy text-balance"
        >
          Who is it for?
        </h2>

        <p className="font-body text-body-lg text-light-on-surface text-pretty">
          This experience resonates most with adults 35 and older who enjoy thoughtful self-reflection, astrology-inspired keepsakes, or a lighthearted conversation starter—without the pressure of swiping on dating apps.
        </p>

        <ul className="flex flex-col gap-gutter-sm pt-gutter-xs">
          {AUDIENCE_POINTS.map((point) => (
            <li key={point.id} className="flex items-start gap-gutter-sm">
              {renderAudienceIcon(point.icon)}
              <span className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="text-soft-navy font-bold">{point.lead}</strong> {point.description}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
