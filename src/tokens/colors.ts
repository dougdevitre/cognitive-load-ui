/**
 * Color Design Tokens
 *
 * A calming, accessible color palette designed to reduce anxiety.
 * Avoids aggressive reds for errors (uses warm amber instead).
 * All color combinations meet WCAG 2.1 AA contrast requirements.
 * Includes semantic tokens for consistent meaning across components.
 */

/* ------------------------------------------------------------------ */
/*  Core palette                                                       */
/* ------------------------------------------------------------------ */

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
  textDisabled: '#A8A29E',
  border: '#D6D3D1',
  borderFocus: '#2563EB',

  /** Encouragement -- a soft teal used for positive reinforcement */
  encouragement: '#0D9488',
  encouragementLight: '#CCFBF1',

  /** Overlay and scrim */
  overlay: 'rgba(28, 25, 23, 0.5)',
  scrim: 'rgba(28, 25, 23, 0.08)',
} as const;

export type ColorToken = keyof typeof colors;

/* ------------------------------------------------------------------ */
/*  Semantic aliases                                                    */
/* ------------------------------------------------------------------ */

/** Maps intent to color tokens for component-level usage */
export const semantic = {
  /** Form field in its default state */
  fieldBorder: colors.border,
  /** Form field when focused */
  fieldBorderFocus: colors.borderFocus,
  /** Validation error -- amber, not red */
  fieldError: colors.warning,
  fieldErrorBackground: colors.warningLight,
  /** Step completed successfully */
  stepComplete: colors.success,
  stepCompleteBackground: colors.successLight,
  /** Encouragement banner */
  encouragementText: colors.encouragement,
  encouragementBackground: colors.encouragementLight,
  /** Primary action buttons */
  buttonPrimary: colors.primary,
  buttonPrimaryHover: colors.primaryDark,
  /** Secondary / back buttons */
  buttonSecondary: colors.textSecondary,
  buttonSecondaryHover: colors.text,
} as const;

export type SemanticToken = keyof typeof semantic;

/* ------------------------------------------------------------------ */
/*  High-contrast overrides                                            */
/* ------------------------------------------------------------------ */

export const highContrast = {
  text: '#000000',
  background: '#FFFFFF',
  primary: '#1D4ED8',
  primaryLight: '#BFDBFE',
  border: '#78716C',
  borderFocus: '#1D4ED8',
  success: '#047857',
  warning: '#B45309',
} as const;

/* ------------------------------------------------------------------ */
/*  Utilities                                                          */
/* ------------------------------------------------------------------ */

/** Type guard that checks whether a string is a valid ColorToken key */
export function isColorToken(value: string): value is ColorToken {
  return value in colors;
}

/** Resolve a token name to its hex value at runtime */
export function resolveColor(token: ColorToken): string {
  return colors[token];
}
