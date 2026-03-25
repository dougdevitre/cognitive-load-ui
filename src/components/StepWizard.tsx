/**
 * StepWizard Component
 *
 * A multi-step wizard that breaks complex court processes into small,
 * manageable steps. Each step shows only the information and inputs
 * needed for that stage, reducing cognitive overload. Includes back/next
 * navigation, step validation, and optional "save and continue later"
 * functionality for users who need breaks.
 */

import React, { useState, useCallback, useEffect } from 'react';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export interface WizardStep {
  /** Display title shown in the progress indicator */
  title: string;
  /** Optional subtitle with helpful context (e.g. "2 fields, ~1 minute") */
  description?: string;
  /** React content rendered for this step */
  content: React.ReactNode;
  /** Optional async validation — return an error message or null */
  validate?: () => Promise<string | null>;
}

export interface StepWizardProps {
  /** Array of step definitions with titles, descriptions, and content */
  steps: WizardStep[];
  /** Called when the user completes all steps */
  onComplete?: () => void;
  /** Called each time the user advances to a new step */
  onStepChange?: (stepIndex: number) => void;
  /** Allow saving progress and resuming later */
  allowSaveProgress?: boolean;
  /** Unique key used for persisting progress in localStorage */
  storageKey?: string;
  /** Encouragement messages shown after completing each step */
  encouragements?: string[];
  /** Additional CSS class name for the wrapper element */
  className?: string;
}

/* ------------------------------------------------------------------ */
/*  Default encouragement messages                                     */
/* ------------------------------------------------------------------ */

const DEFAULT_ENCOURAGEMENTS = [
  "Great job -- you're making progress!",
  "You're doing really well. Keep going.",
  "Almost there -- just a few more steps.",
  "Nice work. Take your time on this next part.",
  "You've got this!",
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function StepWizard({
  steps,
  onComplete,
  onStepChange,
  allowSaveProgress = false,
  storageKey = 'justice-step-wizard',
  encouragements = DEFAULT_ENCOURAGEMENTS,
  className,
}: StepWizardProps): React.ReactElement {
  /* ---- state ---- */
  const [currentStep, setCurrentStep] = useState(0);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [encouragement, setEncouragement] = useState<string | null>(null);
  const [isValidating, setIsValidating] = useState(false);

  /* ---- restore saved progress ---- */
  useEffect(() => {
    if (!allowSaveProgress) return;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as { step: number };
        if (parsed.step >= 0 && parsed.step < steps.length) {
          setCurrentStep(parsed.step);
        }
      }
    } catch {
      // Ignore corrupted storage
    }
  }, [allowSaveProgress, storageKey, steps.length]);

  /* ---- persist progress ---- */
  useEffect(() => {
    if (!allowSaveProgress) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify({ step: currentStep }));
    } catch {
      // Storage full or unavailable — degrade gracefully
    }
  }, [allowSaveProgress, storageKey, currentStep]);

  /* ---- navigation ---- */
  const goNext = useCallback(async () => {
    setValidationError(null);
    const step = steps[currentStep];

    if (step.validate) {
      setIsValidating(true);
      const error = await step.validate();
      setIsValidating(false);
      if (error) {
        setValidationError(error);
        return;
      }
    }

    if (currentStep < steps.length - 1) {
      const next = currentStep + 1;
      setCurrentStep(next);
      setEncouragement(encouragements[currentStep % encouragements.length]);
      onStepChange?.(next);
    } else {
      onComplete?.();
    }
  }, [currentStep, steps, encouragements, onComplete, onStepChange]);

  const goBack = useCallback(() => {
    if (currentStep > 0) {
      setValidationError(null);
      setEncouragement(null);
      const prev = currentStep - 1;
      setCurrentStep(prev);
      onStepChange?.(prev);
    }
  }, [currentStep, onStepChange]);

  /* ---- derived ---- */
  const step = steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === steps.length - 1;
  const progressPercent = Math.round(((currentStep + 1) / steps.length) * 100);

  /* ---- render ---- */
  return (
    <div className={`step-wizard ${className ?? ''}`.trim()} role="group" aria-label="Step-by-step form">
      {/* Progress indicator */}
      <div className="step-wizard__progress" aria-live="polite">
        <span className="step-wizard__progress-text">
          Step {currentStep + 1} of {steps.length}
        </span>
        <div
          className="step-wizard__progress-bar"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Encouragement banner */}
      {encouragement && (
        <div className="step-wizard__encouragement" role="status" aria-live="polite">
          {encouragement}
        </div>
      )}

      {/* Step header */}
      <div className="step-wizard__header">
        <h2 className="step-wizard__title">{step.title}</h2>
        {step.description && (
          <p className="step-wizard__description">{step.description}</p>
        )}
      </div>

      {/* Step content */}
      <div className="step-wizard__content">{step.content}</div>

      {/* Validation error */}
      {validationError && (
        <div className="step-wizard__error" role="alert">
          {validationError}
        </div>
      )}

      {/* Navigation */}
      <div className="step-wizard__nav">
        {!isFirst && (
          <button
            type="button"
            className="step-wizard__btn step-wizard__btn--back"
            onClick={goBack}
          >
            Back
          </button>
        )}
        <button
          type="button"
          className="step-wizard__btn step-wizard__btn--next"
          onClick={goNext}
          disabled={isValidating}
        >
          {isLast ? 'Submit' : 'Next'}
        </button>
      </div>

      {/* Save and continue later */}
      {allowSaveProgress && (
        <p className="step-wizard__save-note" aria-live="polite">
          Your progress is saved automatically. You can close this page and come back later.
        </p>
      )}
    </div>
  );
}
