/**
 * Shared Type Definitions
 *
 * Common types used across the Cognitive Load Reducer UI Kit.
 * Defines interfaces for theme configuration, component variants,
 * and accessibility settings.
 */

/** Complexity levels for the plain language system */
export type ComplexityLevel = 'standard' | 'plain' | 'simplest';

/** Alert variants used across notification components */
export type AlertVariant = 'info' | 'success' | 'warning' | 'action-needed';

/** Theme configuration for the design system */
export interface ThemeConfig {
  /** Default complexity level for new users */
  defaultComplexity: ComplexityLevel;
  /** Whether to show encouragement messages */
  enableEncouragement: boolean;
  /** Whether to allow saving and resuming progress */
  enableSaveProgress: boolean;
}

/** Step definition used by wizard and guided flow components */
export interface StepDefinition {
  id: string;
  title: string;
  description?: string;
  /** Help text shown when the user requests more information */
  helpText?: string;
  /** Plain language version of the help text */
  plainHelpText?: string;
}
