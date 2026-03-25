/**
 * CalmAlert Component
 *
 * An alert/notification component designed to inform without alarming.
 * Uses calming colors, gentle language, and clear next-step guidance
 * instead of aggressive red error states. Important for users who are
 * already under extreme stress -- a scary error message can cause
 * complete abandonment of a critical legal process.
 */

import React from 'react';

export interface CalmAlertProps {
  /** The type of alert -- determines visual styling and tone */
  variant: 'info' | 'success' | 'warning' | 'action-needed';
  /** Main alert message */
  message: string;
  /** Optional guidance on what to do next */
  nextStep?: string;
  /** Whether the alert can be dismissed */
  dismissible?: boolean;
  /** Called when the alert is dismissed */
  onDismiss?: () => void;
}

export function CalmAlert(_props: CalmAlertProps): React.ReactElement {
  // TODO: Implement calming alert with gentle visual design
  return React.createElement('div', null, 'CalmAlert placeholder');
}
