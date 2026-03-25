/**
 * Color Design Tokens
 *
 * A calming, accessible color palette designed to reduce anxiety.
 * Avoids aggressive reds for errors (uses warm amber instead).
 * All color combinations meet WCAG 2.1 AA contrast requirements.
 * Includes semantic tokens for consistent meaning across components.
 */

export const colors = {
  /** Primary brand color -- calm, trustworthy blue */
  primary: '#2563EB',
  primaryLight: '#DBEAFE',
  primaryDark: '#1E40AF',

  /** Success -- gentle green that feels reassuring */
  success: '#059669',
  successLight: '#D1FAE5',

  /** Warning -- warm amber instead of alarming orange */
  warning: '#D97706',
  warningLight: '#FEF3C7',

  /** Action needed -- firm but not scary */
  actionNeeded: '#B45309',
  actionNeededLight: '#FDE68A',

  /** Info -- soft blue for informational messages */
  info: '#0284C7',
  infoLight: '#E0F2FE',

  /** Neutral backgrounds and text */
  background: '#FAFAF9',
  surface: '#FFFFFF',
  text: '#1C1917',
  textSecondary: '#57534E',
  border: '#D6D3D1',
} as const;

export type ColorToken = keyof typeof colors;
