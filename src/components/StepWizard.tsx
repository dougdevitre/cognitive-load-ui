/**
 * StepWizard Component
 *
 * A multi-step wizard that breaks complex court processes into small,
 * manageable steps. Each step shows only the information and inputs
 * needed for that stage, reducing cognitive overload. Includes back/next
 * navigation, step validation, and optional "save and continue later"
 * functionality for users who need breaks.
 */

import React from 'react';

export interface StepWizardProps {
  /** Array of step definitions with titles, descriptions, and content */
  steps: Array<{
    title: string;
    description?: string;
    content: React.ReactNode;
  }>;
  /** Called when the user completes all steps */
  onComplete?: () => void;
  /** Allow saving progress and resuming later */
  allowSaveProgress?: boolean;
}

export function StepWizard(_props: StepWizardProps): React.ReactElement {
  // TODO: Implement multi-step wizard with progress tracking
  return React.createElement('div', null, 'StepWizard placeholder');
}
