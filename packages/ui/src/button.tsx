import { Button as BaseButton } from '@base-ui/react/button';
import * as stylex from '@stylexjs/stylex';
import type { ComponentPropsWithoutRef } from 'react';
import { colors, radius, space } from './tokens.stylex';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends Omit<ComponentPropsWithoutRef<typeof BaseButton>, 'style'> {
  size?: ButtonSize;
  style?: stylex.StyleXStyles;
  variant?: ButtonVariant;
}

const styles = stylex.create({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    borderRadius: radius.md,
    borderWidth: '1px',
    borderStyle: 'solid',
    fontFamily: 'inherit',
    fontWeight: 500,
    cursor: 'pointer',
    transitionProperty: 'opacity, background-color, border-color',
    transitionDuration: '120ms',
    ':disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
  primary: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
    color: colors.accentText,
    ':hover': {
      opacity: 0.88,
    },
  },
  secondary: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
    color: colors.text,
    ':hover': {
      opacity: 0.85,
    },
  },
  ghost: {
    backgroundColor: 'transparent',
    borderColor: 'transparent',
    color: colors.text,
    ':hover': {
      backgroundColor: colors.surface,
    },
  },
  sm: {
    fontSize: '0.875rem',
    paddingBlock: '6px',
    paddingInline: space.md,
  },
  md: {
    fontSize: '0.9375rem',
    paddingBlock: space.sm,
    paddingInline: space.lg,
  },
});

export function Button({
  size = 'md',
  style,
  type = 'button',
  variant = 'primary',
  ...props
}: ButtonProps) {
  return (
    <BaseButton
      {...props}
      {...stylex.props(styles.base, styles[variant], styles[size], style)}
      type={type}
    />
  );
}
