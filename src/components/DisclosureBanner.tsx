import { Info } from 'lucide-react';

export function DisclosureBanner() {
  return (
    <div
      role="region"
      aria-label="Affiliate disclosure banner"
      className="w-full bg-soft-navy text-light-on-primary-container border-b border-rose-gold/40 px-page-margin py-gutter-sm"
    >
      <div className="max-w-3xl mx-auto flex items-start sm:items-center justify-center gap-gutter-sm">
        <Info className="w-[17px] h-[17px] text-rose-gold shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <p className="font-body text-body-sm text-light-on-primary-container text-pretty">
          This page contains affiliate links. I may earn a commission at no extra cost to you. For entertainment purposes only.
        </p>
      </div>
    </div>
  );
}
