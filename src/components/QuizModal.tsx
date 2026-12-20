import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, X } from 'lucide-react';
import {
  PREFERENCE_OPTIONS,
  VALUE_OPTIONS,
  WEEKEND_OPTIONS,
  type QuizAnswers,
} from '../data/reviewContent';

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_ANSWERS: QuizAnswers = {
  firstName: '',
  birthDate: '',
  preference: '',
  coreValue: '',
  weekendEnergy: '',
};

const TOTAL_STEPS = 5;

function getZodiacSign(dateString: string): string {
  if (!dateString) return 'Your sign';
  const parts = dateString.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 'Your sign';
  const month = parts[1];
  const day = parts[2];

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return 'Aries';
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return 'Taurus';
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return 'Gemini';
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return 'Cancer';
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return 'Leo';
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return 'Virgo';
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return 'Libra';
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return 'Scorpio';
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return 'Sagittarius';
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return 'Capricorn';
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return 'Aquarius';
  return 'Pisces';
}

export function QuizModal({ isOpen, onClose }: QuizModalProps) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>(INITIAL_ANSWERS);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const isComplete = step === TOTAL_STEPS;
  const selectedValue =
    VALUE_OPTIONS.find((opt) => opt.id === answers.coreValue) ?? VALUE_OPTIONS[0];
  const selectedWeekend =
    WEEKEND_OPTIONS.find((opt) => opt.id === answers.weekendEnergy) ?? WEEKEND_OPTIONS[0];
  const zodiac = getZodiacSign(answers.birthDate);
  const displayName = answers.firstName.trim() || 'Reader';

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setStep(0);
    setError('');
  };

  const handleNext = () => {
    setError('');

    if (step === 0 && !answers.firstName.trim()) {
      setError('Please enter your first name to personalize the preview.');
      return;
    }
    if (step === 1 && !answers.birthDate) {
      setError('Please select a birth date to continue.');
      return;
    }
    if (step === 2 && !answers.preference) {
      setError('Please choose a preference to continue.');
      return;
    }
    if (step === 3 && !answers.coreValue) {
      setError('Please pick the quality that matters most to you.');
      return;
    }
    if (step === 4 && !answers.weekendEnergy) {
      setError('Please select a weekend rhythm to see your preview summary.');
      return;
    }

    setStep((prev) => Math.min(prev + 1, TOTAL_STEPS));
  };

  const handleBack = () => {
    setError('');
    setStep((prev) => Math.max(prev - 1, 0));
  };

  const progressPercent = isComplete ? 100 : ((step + 1) / TOTAL_STEPS) * 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-primary/60 p-page-margin"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-cream-white border border-light-outline-variant rounded-lg shadow-xl flex flex-col">
        <div className="flex items-start justify-between gap-gutter-md px-gutter-lg pt-gutter-lg pb-gutter-md border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm font-bold text-light-secondary tracking-wide">
              {isComplete ? 'Preview Complete' : `Question ${step + 1} of ${TOTAL_STEPS}`}
            </span>
            <h2
              id="quiz-modal-title"
              className="font-headline text-headline-md font-semibold text-soft-navy"
            >
              {isComplete ? 'Your Reflection Summary' : 'Soulmate Sketch Preview Quiz'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quiz dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full text-light-on-surface-variant hover:bg-light-surface-container hover:text-soft-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-navy transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="w-full h-1 bg-light-surface-container" aria-hidden="true">
          <div
            className="h-full bg-rose-gold transition-[width] duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="p-gutter-lg flex flex-col gap-gutter-md">
          {!isComplete ? (
            <>
              {step === 0 && (
                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="quiz-first-name"
                    className="font-headline text-title-lg font-semibold text-soft-navy"
                  >
                    What is your first name?
                  </label>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Used only inside this private browser preview—never saved or shared.
                  </p>
                  <input
                    id="quiz-first-name"
                    type="text"
                    value={answers.firstName}
                    onChange={(event) => {
                      setAnswers((prev) => ({ ...prev, firstName: event.target.value }));
                      if (error) setError('');
                    }}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter') handleNext();
                    }}
                    placeholder="e.g., Hannah"
                    autoFocus
                    className="mt-gutter-xs w-full px-gutter-md py-gutter-sm min-h-[44px] rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md placeholder:text-light-outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-soft-navy"
                  />
                </div>
              )}

              {step === 1 && (
                <div className="flex flex-col gap-gutter-sm">
                  <label
                    htmlFor="quiz-birth-date"
                    className="font-headline text-title-lg font-semibold text-soft-navy"
                  >
                    When is your birthday?
                  </label>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    As noted in our review, the official service uses your birth date for astrology-inspired symbolism.
                  </p>
                  <input
                    id="quiz-birth-date"
                    type="date"
                    value={answers.birthDate}
                    onChange={(event) => {
                      setAnswers((prev) => ({ ...prev, birthDate: event.target.value }));
                      if (error) setError('');
                    }}
                    className="mt-gutter-xs w-full px-gutter-md py-gutter-sm min-h-[44px] rounded-[8px] bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-body-md tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-soft-navy"
                  />
                </div>
              )}

              {step === 2 && (
                <fieldset className="flex flex-col gap-gutter-sm">
                  <legend className="font-headline text-title-lg font-semibold text-soft-navy">
                    Who would you like to picture?
                  </legend>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Select the portrait preference you would choose on the questionnaire.
                  </p>
                  <div className="mt-gutter-xs flex flex-col gap-gutter-sm">
                    {PREFERENCE_OPTIONS.map((option) => {
                      const selected = answers.preference === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, preference: option }));
                            if (error) setError('');
                          }}
                          className={`w-full text-left px-gutter-md py-gutter-md rounded-[8px] border font-body text-body-md transition-colors duration-150 cursor-pointer ${
                            selected
                              ? 'bg-soft-navy text-light-on-primary border-soft-navy font-bold'
                              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {step === 3 && (
                <fieldset className="flex flex-col gap-gutter-sm">
                  <legend className="font-headline text-title-lg font-semibold text-soft-navy">
                    Which quality matters most in a partner?
                  </legend>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Choose the trait that feels most grounding in this chapter of your life.
                  </p>
                  <div className="mt-gutter-xs flex flex-col gap-gutter-sm">
                    {VALUE_OPTIONS.map((option) => {
                      const selected = answers.coreValue === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, coreValue: option.id }));
                            if (error) setError('');
                          }}
                          className={`w-full text-left px-gutter-md py-gutter-md rounded-[8px] border font-body text-body-md transition-colors duration-150 cursor-pointer ${
                            selected
                              ? 'bg-soft-navy text-light-on-primary border-soft-navy font-bold'
                              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {step === 4 && (
                <fieldset className="flex flex-col gap-gutter-sm">
                  <legend className="font-headline text-title-lg font-semibold text-soft-navy">
                    Which weekend pace feels most like you?
                  </legend>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    The written summary uses small lifestyle preferences to frame its reflection.
                  </p>
                  <div className="mt-gutter-xs flex flex-col gap-gutter-sm">
                    {WEEKEND_OPTIONS.map((option) => {
                      const selected = answers.weekendEnergy === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, weekendEnergy: option.id }));
                            if (error) setError('');
                          }}
                          className={`w-full text-left px-gutter-md py-gutter-md rounded-[8px] border font-body text-body-md transition-colors duration-150 cursor-pointer ${
                            selected
                              ? 'bg-soft-navy text-light-on-primary border-soft-navy font-bold'
                              : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:bg-light-surface-container-low'
                          }`}
                        >
                          {option.label}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {error && (
                <p role="alert" className="font-body text-body-sm text-light-error">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-between gap-gutter-md pt-gutter-sm border-t border-light-outline-variant/60">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={step === 0}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-[8px] font-label text-label-md font-bold text-soft-navy hover:bg-light-surface-container disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm min-h-[44px] rounded-[8px] bg-soft-navy text-light-on-primary font-label text-label-md font-bold border border-rose-gold/50 hover:bg-light-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-soft-navy transition-colors cursor-pointer"
                >
                  <span>{step === TOTAL_STEPS - 1 ? 'See Preview Summary' : 'Continue'}</span>
                  <ArrowRight className="w-4 h-4 text-rose-gold" aria-hidden="true" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex flex-wrap items-center gap-gutter-xs font-body text-body-sm text-light-secondary">
                  <span>Prepared for {displayName}</span>
                  <span aria-hidden="true">·</span>
                  <span>{zodiac}</span>
                  <span aria-hidden="true">·</span>
                  <span>Preference: {answers.preference}</span>
                </div>

                <h3 className="font-headline text-headline-md font-semibold text-soft-navy">
                  {selectedValue.archetype}
                </h3>

                <p className="font-body text-body-md text-light-on-surface text-pretty">
                  Based on your answers, the written reflection highlights a partner characterized by{' '}
                  <strong className="text-soft-navy font-bold">{selectedValue.trait}</strong>. Someone who appreciates your unhurried rhythm might naturally cross your path near{' '}
                  <span className="text-soft-navy font-bold">{selectedWeekend.setting}</span>.
                </p>

                <p className="font-body text-body-sm text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant/60">
                  Preview note: This sample demonstrates the tone of the five-question intake and written reading. It does not generate or order an actual portrait. For entertainment purposes only.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-gutter-sm min-h-[44px] rounded-[8px] border border-light-outline-variant bg-light-surface-container-lowest text-soft-navy font-label text-label-md font-bold hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Retake Preview</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center px-gutter-lg py-gutter-sm min-h-[44px] rounded-[8px] bg-soft-navy text-light-on-primary font-label text-label-md font-bold border border-rose-gold/50 hover:bg-light-primary transition-colors cursor-pointer"
                >
                  Return to Review
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
