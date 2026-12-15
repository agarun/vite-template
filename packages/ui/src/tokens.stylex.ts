import * as stylex from '@stylexjs/stylex';

const DARK = '@media (prefers-color-scheme: dark)';

export const colors = stylex.defineVars({
  bg: { default: '#ffffff', [DARK]: '#111113' },
  surface: { default: '#f4f4f6', [DARK]: '#1b1b1f' },
  border: { default: '#e2e2e7', [DARK]: '#2c2c33' },
  text: { default: '#111113', [DARK]: '#f4f4f6' },
  textMuted: { default: '#5e5e68', [DARK]: '#9c9ca8' },
  accent: { default: '#18181b', [DARK]: '#f4f4f6' },
  accentText: { default: '#ffffff', [DARK]: '#111113' },
});

export const radius = stylex.defineVars({
  sm: '6px',
  md: '8px',
  lg: '12px',
});

export const space = stylex.defineVars({
  xs: '4px',
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
});
