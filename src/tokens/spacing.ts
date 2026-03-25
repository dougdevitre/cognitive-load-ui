/**
 * Spacing Design Tokens
 *
 * Generous spacing scale to prevent visual crowding. When users are
 * stressed, cramped interfaces feel overwhelming. These tokens ensure
 * consistent, breathable layouts that give each element room to be
 * understood independently.
 */

export const spacing = {
  /** 4px -- minimal spacing for tight internal padding */
  xs: '0.25rem',
  /** 8px -- compact spacing */
  sm: '0.5rem',
  /** 12px -- default internal padding */
  md: '0.75rem',
  /** 16px -- standard spacing between related elements */
  lg: '1rem',
  /** 24px -- spacing between distinct sections */
  xl: '1.5rem',
  /** 32px -- generous section separation */
  '2xl': '2rem',
  /** 48px -- major section breaks */
  '3xl': '3rem',
  /** 64px -- page-level spacing */
  '4xl': '4rem',
} as const;

export type SpacingToken = keyof typeof spacing;
