/**
 * Typography Design Tokens
 *
 * Font scales and styles optimized for readability under stress.
 * Larger base font size (18px) for reduced eye strain. Generous
 * line height for easier scanning. Limited font weight variations
 * to maintain visual calm. Designed for users who may be reading
 * in difficult conditions (courthouse waiting rooms, mobile phones).
 */

export const typography = {
  fontFamily: {
    body: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
    heading: '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif',
    mono: '"Fira Code", "Cascadia Code", monospace',
  },

  fontSize: {
    xs: '0.75rem',    // 12px -- use sparingly
    sm: '0.875rem',   // 14px -- secondary text
    base: '1.125rem', // 18px -- larger than typical for readability
    lg: '1.25rem',    // 20px
    xl: '1.5rem',     // 24px
    '2xl': '1.875rem', // 30px
    '3xl': '2.25rem', // 36px
  },

  lineHeight: {
    tight: '1.25',
    normal: '1.6',   // generous for readability
    relaxed: '1.75',
  },

  fontWeight: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
} as const;

export type TypographyToken = keyof typeof typography;
